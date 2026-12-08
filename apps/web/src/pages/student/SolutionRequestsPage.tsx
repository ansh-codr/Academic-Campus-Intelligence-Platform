import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';

type Area = 'campus' | 'academic';
const categories = {
  campus: ['Maintenance', 'Events', 'Faculty or staff concerns', 'Hostel', 'Wi-Fi and IT', 'Facilities', 'Other'],
  academic: ['Subject doubts', 'Assignments', 'Exams', 'Marks', 'Syllabus', 'Study resources', 'Academic grievances', 'Other'],
};
const statuses = ['Submitted', 'In review', 'Resolved'] as const;
type Status = typeof statuses[number];
type RequestRecord = { id: string; ownerId: string; area: Area; category: string; title: string; description: string; status: Status; resolution?: string; createdAt?: { seconds: number } | null };
const field = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white';
const panel = 'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900';
const primary = 'rounded-xl bg-brand-blue px-4 py-2 font-semibold text-white disabled:opacity-50';

export function SolutionRequestsPage({ area, admin = false }: { area: Area; admin?: boolean }) {
  const { user, role, isEmailVerified } = useAuth();
  const [records, setRecords] = useState<RequestRecord[]>([]);
  const [category, setCategory] = useState(categories[area][0]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const uid = user?.id;
  const authorizedAdmin = admin && role === 'ADMIN';
  useEffect(() => {
    setRecords([]); setLoading(true); setError(''); setNotice('');
    if (!uid || (admin && !authorizedAdmin)) { setLoading(false); return; }
    const ref = collection(db, 'solutionRequests');
    const q = authorizedAdmin ? query(ref, where('area', '==', area)) : query(ref, where('ownerId', '==', uid));
    return onSnapshot(q, snap => {
      setRecords(snap.docs.map(d => ({ ...d.data(), id: d.id } as RequestRecord)).filter(r => r.area === area).sort((a,b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)));
      setLoading(false); setError('');
    }, () => { setLoading(false); setError('Requests could not be loaded. Check your connection and Firebase access.'); });
  }, [uid, area, admin, authorizedAdmin]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!uid || !isEmailVerified || busy || !categories[area].includes(category) || title.trim().length < 3 || description.trim().length < 10) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await addDoc(collection(db, 'solutionRequests'), { ownerId: uid, area, category, title: title.trim(), description: description.trim(), status: 'Submitted', resolution: '', createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      setTitle(''); setDescription(''); setNotice('Your request was submitted successfully.');
    } catch { setError('Submission failed. Please check your connection and try again.'); }
    finally { setBusy(false); }
  }
  async function update(record: RequestRecord, status: Status) {
    if (!authorizedAdmin || busy) return;
    setBusy(true); setError(''); setNotice('');
    try {
      await updateDoc(doc(db, 'solutionRequests', record.id), { status, resolution: (drafts[record.id] ?? record.resolution ?? '').trim(), updatedAt: serverTimestamp() });
      setNotice('Request updated.');
    } catch { setError('Unable to update this request.'); }
    finally { setBusy(false); }
  }
  const name = area === 'campus' ? 'Campus' : 'Academic';
  return <section className="mx-auto max-w-5xl space-y-6">
    <header className="space-y-3">
      <div className="flex flex-wrap gap-4 text-sm font-semibold text-brand-blue">
        {admin ? <><Link to="/admin/campus-requests">Campus requests</Link><Link to="/admin/academic-requests">Academic requests</Link></> : <><Link to="/portal/overview">← Choose services</Link><Link to={area === 'campus' ? '/portal/academic' : '/portal/campus'}>Switch to {area === 'campus' ? 'Academic' : 'Campus'} Solutions</Link></>}
      </div>
      <h1 className="text-3xl font-extrabold">{name} {admin ? 'request management' : 'Solutions'}</h1>
      <p className="text-slate-600 dark:text-slate-300">{admin ? 'Review requests and share resolutions with their owners.' : 'Choose a problem, submit a private request and follow its progress.'}</p>
    </header>
    {!admin && <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories[area].map(item => <button type="button" key={item} onClick={() => { setCategory(item); document.getElementById('solution-title')?.focus(); }} className={panel + ' text-left font-semibold ' + (category === item ? 'ring-2 ring-brand-blue' : '')} aria-pressed={category === item}>{item}</button>)}
      </div>
      <form onSubmit={submit} className={panel + ' space-y-4'}>
        <h2 className="text-xl font-bold">Submit a {name.toLowerCase()} request</h2>
        {!isEmailVerified && <p role="status" className="text-sm text-amber-600">Verify your email before submitting. Use the verification controls in your workspace.</p>}
        <label className="block space-y-1"><span className="text-sm font-semibold">Category</span><select className={field} value={category} onChange={e => setCategory(e.target.value)}>{categories[area].map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="block space-y-1"><span className="text-sm font-semibold">Title</span><input id="solution-title" className={field} value={title} onChange={e => setTitle(e.target.value)} required minLength={3} maxLength={120}/></label>
        <label className="block space-y-1"><span className="text-sm font-semibold">Describe your problem</span><textarea className={field} rows={5} value={description} onChange={e => setDescription(e.target.value)} required minLength={10} maxLength={4000}/></label>
        <p className="text-xs text-slate-500">Your request is visible to you and authorized administrators. This is not an anonymous or emergency reporting service. Avoid including unnecessary sensitive information.</p>
        <button className={primary} disabled={busy || !isEmailVerified}>{busy ? 'Submitting…' : 'Submit request'}</button>
      </form>
      <div className={panel + ' flex flex-wrap gap-4 text-sm font-semibold text-brand-blue'}>
        {area === 'campus' ? <><Link to="/portal/campus-guide">Campus dashboard and incidents</Link><Link to="/portal/report">Existing maintenance reporting</Link><Link to="/portal/tickets">Existing tickets</Link><Link to="/portal/campus-care">Campus Care AI</Link><Link to="/portal/clubs">Campus clubs</Link></> : <><Link to="/portal/learning">Learning dashboard</Link><Link to="/portal/studymate">StudyMate AI</Link><Link to="/portal/resources">Study resources</Link><Link to="/auth/complete-profile">Verify student enrollment</Link></>}
      </div>
    </>}
    {error && <p role="alert" className="rounded-xl bg-rose-100 p-3 text-rose-800">{error}</p>}
    {notice && <p role="status" className="rounded-xl bg-emerald-100 p-3 text-emerald-800">{notice}</p>}
    <h2 className="text-xl font-bold">{admin ? 'Incoming requests' : 'My requests'}</h2>
    {loading ? <p role="status">Loading requests…</p> : !records.length && !error ? <p>No requests yet.</p> : null}
    {records.map(record => <article key={record.id} className={panel + ' space-y-3'}>
      <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold break-words">{record.title}</h3><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">{record.status}</span></div>
      <p className="text-xs text-slate-500">{record.category} · {record.id}</p>
      <p className="whitespace-pre-wrap break-words">{record.description}</p>
      {record.resolution && <p className="whitespace-pre-wrap break-words text-sm"><strong>Resolution:</strong> {record.resolution}</p>}
      {authorizedAdmin && <div className="space-y-2"><label className="block text-sm">Resolution note<textarea className={field} maxLength={2000} value={drafts[record.id] ?? record.resolution ?? ''} onChange={e => setDrafts(prev => ({ ...prev, [record.id]: e.target.value }))}/></label><div className="flex flex-wrap gap-2">{statuses.map(status => <button type="button" className={primary} disabled={busy} key={status} onClick={() => update(record, status)}>{status}</button>)}</div></div>}
    </article>)}
  </section>;
}
