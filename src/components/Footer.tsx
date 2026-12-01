import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Terminal size={16} className="text-emerald-400" />
          OpenMainframe — a home for open apps
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <Link to="/apps" className="hover:text-white transition-colors">App directory</Link>
          <Link to="/community" className="hover:text-white transition-colors">Community</Link>
          <a href="https://github.com/Sairm9/open-source-app-integration-website" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
            Source
          </a>
        </div>
        <p className="text-xs text-slate-500">MIT licensed. Built in the open.</p>
      </div>
    </footer>
  );
}
