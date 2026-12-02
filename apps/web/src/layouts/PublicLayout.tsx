import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/common/BrandMark';
import { ThemeToggle } from '@/components/common/ThemeToggle';

const links = [
  { label: 'Academics', href: '/#academic' },
  { label: 'Campus', href: '/#campus' },
  { label: 'How it works', href: '/#how-it-works' },
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return (
    <div className="public-shell min-h-screen flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-slate-900 focus:px-4 focus:py-3">Skip to main content</a>
      <header className="public-header sticky top-0 z-40" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('public-menu-toggle')?.focus();
        }
      }}>
        <div className="public-inner public-header-row">
          <Link to="/" onClick={() => setOpen(false)}><BrandMark /></Link>
          <nav aria-label="Main navigation" className="public-nav">
            {links.map(({ label, href }) => (
              <Link key={href} to={href} aria-current={pathname === '/' && hash === href.slice(1) ? 'location' : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="public-entry">
            <ThemeToggle variant="outline" />
            <Link to="/auth/login">Log in</Link>
            <Link className="public-join" to="/auth/register">Get started <ArrowUpRight size={16} /></Link>
          </div>
          <div className="public-menu">
            <ThemeToggle />
            <button id="public-menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
              aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="public-mobile-nav" hidden={!open}>
          {[...links, { label: 'Student sign in', href: '/auth/login' }, { label: 'Create an account', href: '/auth/register' }, { label: 'Staff sign in', href: '/auth/admin-login' }].map(({ label, href }) => (
            <Link key={href} onClick={() => setOpen(false)} to={href}>{label}<ArrowUpRight size={16} /></Link>
          ))}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <div className={pathname === '/' ? undefined : 'public-auth route-enter'} key={pathname}><Outlet /></div>
      </main>
      <footer className="public-footer">
        <div className="public-inner">
          <div className="public-footer-grid">
            <Link to="/"><BrandMark /></Link>
            <nav aria-label="Explore SolveSphere">
              {links.map(({ label, href }) => <Link key={href} to={href}>{label}</Link>)}
            </nav>
            <nav aria-label="Workspace access">
              <Link to="/auth/login">Student sign in</Link>
              <Link to="/auth/register">Create an account</Link>
              <Link to="/auth/admin-login">Staff sign in</Link>
            </nav>
          </div>
          <p>© {new Date().getFullYear()} SolveSphere AI</p>
        </div>
      </footer>
    </div>
  );
}
