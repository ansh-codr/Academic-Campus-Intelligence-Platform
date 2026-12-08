import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, GraduationCap, ArrowRight, BookOpen, Ticket, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export const ServiceSelectionPage: React.FC = () => {
  const { user } = useAuth();
  return (
    <section className="mx-auto max-w-5xl space-y-8 py-6 sm:py-12">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">Your personal help center</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">How can we help you today{user?.fullName ? ', ' + user.fullName.split(' ')[0] : ''}?</h1>
        <p className="text-base text-slate-600 dark:text-slate-300">Choose the kind of problem you are facing. You can switch services at any time without signing in again.</p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        <Link to="/portal/campus" className="group flex flex-col gap-5 rounded-3xl border border-blue-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-blue-900 dark:bg-slate-900 sm:p-8">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"><Building2 size={30}/></span>
          <h2 className="text-2xl font-bold">Campus Solutions</h2>
          <p className="text-slate-600 dark:text-slate-300">Get help with maintenance, events, faculty or staff concerns, IT, hostel facilities and other campus problems.</p>
          <div className="mt-auto flex items-center justify-between rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white">Explore Campus <ArrowRight size={20}/></div>
        </Link>
        <Link to="/portal/academic" className="group flex flex-col gap-5 rounded-3xl border border-violet-200 bg-white p-6 shadow-sm transition hover:shadow-lg dark:border-violet-900 dark:bg-slate-900 sm:p-8">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-200"><GraduationCap size={30}/></span>
          <h2 className="text-2xl font-bold">Academic Solutions</h2>
          <p className="text-slate-600 dark:text-slate-300">Find help with subject doubts, assignments, exams, marks, syllabus, study resources and academic concerns.</p>
          <div className="mt-auto flex items-center justify-between rounded-xl bg-violet-700 px-4 py-3 font-semibold text-white">Explore Academics <ArrowRight size={20}/></div>
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 text-sm">
        <Link to="/portal/tickets" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"><Ticket size={20}/> Track existing campus tickets <ArrowRight className="ml-auto" size={16}/></Link>
        <Link to="/portal/academic-requests" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700"><BookOpen size={20}/> Track academic requests <ArrowRight className="ml-auto" size={16}/></Link>
      </div>
      <p className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400"><ShieldCheck size={18} className="shrink-0"/> Enrollment verification is only needed for protected institutional student services. <Link to="/auth/complete-profile" className="underline">Manage enrollment</Link></p>
    </section>
  );
};
