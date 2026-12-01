import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Terminal, Menu, X } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/apps', label: 'Apps' },
  { to: '/notes', label: 'Notes' },
  { to: '/pomodoro', label: 'Pomodoro' },
  { to: '/converter', label: 'Converter' },
  { to: '/community', label: 'Community' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-[#0b0f14]/85 backdrop-blur border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15 ring-1 ring-emerald-400/40 text-emerald-400 group-hover:bg-emerald-400/25 transition-colors">
            <Terminal size={18} />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            Open<span className="text-emerald-400">Mainframe</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="https://github.com/Sairm9/open-source-app-integration-website"
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-md border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-400/20 transition-colors"
          >
            Star on GitHub
          </a>
        </div>

        <button
          className="rounded-md p-2 text-slate-300 hover:bg-white/10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#0b0f14]/95 px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-md px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
