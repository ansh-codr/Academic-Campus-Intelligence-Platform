const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../apps/web/src');
const read=(p)=>fs.readFileSync(path.join(root,p),'utf8');

test('all required product routes remain registered',()=>{
  const app=read('App.tsx');
  for(const route of [
    '/auth/login','/auth/register','/auth/complete-profile','/auth/admin-login','/portal','/admin',
    'overview','academic','subjects','timeline','resources','studymate','practice',
    'campus','report','tickets','speak-freely','clubs','profile','settings',
    'dashboard','complaints','clusters','analytics'
  ]) assert.ok(app.includes('path="'+route+'"'), 'Missing route '+route);
});
test('protected student and admin workspaces preserve authentication guards',()=>{
  const app=read('App.tsx');
  assert.match(app,/RequireAuth/);
  assert.match(app,/RequireAdmin/);
  assert.match(app,/role\s*!==\s*'ADMIN'/);
});
test('backend adapters are still referenced by workspace pages',()=>{
  assert.match(read('pages/student/StudentOverviewPage.tsx'),/AcademicService\.getSubjects/);
  assert.match(read('pages/student/StudentOverviewPage.tsx'),/CampusService\.getTickets/);
  assert.match(read('pages/student/ReportIssuePage.tsx'),/CampusService\.createTicket/);
  assert.match(read('pages/admin/AdminDashboardPage.tsx'),/AdminService\.getOverview/);
});
test('visual foundation supports keyboard interaction and reduced motion',()=>{
  const css=read('styles/index.css');
  assert.match(css,/:focus-visible/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(read('components/ui/Modal.tsx'),/aria-modal="true"/);
  assert.match(read('components/ui/Tabs.tsx'),/role="tablist"/);
});
test('marketing preview never claims real analytics data',()=>{
  const hero=read('pages/landing/LandingPage.tsx');
  const preview=read('components/marketing/PlatformShowcase.tsx');
  assert.match(hero,/Get Started Free/);
  assert.match(preview,/Sample view/);
});

test('problem-first routes are connected and preserve existing tools',()=>{
  const app=read('App.tsx');
  assert.match(app,/path="overview" element=\{<ServiceSelectionPage/);
  assert.match(app,/path="campus" element=\{<SolutionRequestsPage/);
  assert.match(app,/path="academic" element=\{<SolutionRequestsPage/);
  assert.match(app,/path="learning" element=\{<RequireEnrollment/);
  assert.match(app,/path="academic-requests" element=\{<SolutionRequestsPage[^\n]*admin/);
  const requests=read('pages/student/SolutionRequestsPage.tsx');
  assert.match(requests,/where\('ownerId', '==', uid\)/);
  assert.match(requests,/addDoc\(collection\(db, 'solutionRequests'\)/);
  const rules=fs.readFileSync(path.resolve(root,'../../../firestore.rules'),'utf8');
  assert.match(rules,/match \/solutionRequests\/\{requestId\}/);
  assert.match(rules,/isOwner\(resource.data.ownerId\)/);
  assert.match(rules,/isOwner\(request.resource.data.ownerId\)/);
});
