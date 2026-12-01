import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Plug, Boxes, ShieldCheck, Rocket, GitFork, Star } from 'lucide-react';

const features = [
  {
    icon: Boxes,
    title: 'Built-in sub-apps',
    text: 'Notes, focus timer, converter and a community board — ready the moment you land, no installs.',
  },
  {
    icon: Plug,
    title: 'Connect anything',
    text: 'The directory links out to the best open-source apps and lets anyone register their own project.',
  },
  {
    icon: ShieldCheck,
    title: 'Open by design',
    text: 'Everything is public and MIT licensed. Data lives in an open database anyone can read.',
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[100px]" />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <Sparkles size={13} /> 100% open source — MIT license
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.15] text-white sm:text-6xl">
            One mainframe.{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Every open app.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            OpenMainframe is a launchpad for open source: mini-apps that run right here, and a
            directory that connects you to the wider open ecosystem.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/apps"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 sm:w-auto"
            >
              Browse the directory
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/notes"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 sm:w-auto"
            >
              <Rocket size={16} /> Launch a sub-app
            </Link>
          </div>
          <div className="mx-auto mt-14 flex max-w-lg items-center justify-center gap-8 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Star size={14} className="text-amber-400" /> Community built</span>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="inline-flex items-center gap-1.5"><GitFork size={14} className="text-cyan-400" /> Fork and extend</span>
          </div>
        </div>
        <div className="glow-line h-px w-full opacity-40" />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-center text-2xl sm:text-3xl">Why OpenMainframe</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="glass rounded-xl p-6 transition-colors hover:bg-white/[0.07]">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/30">
                <f.icon size={18} />
              </span>
              <h3 className="mt-4 text-base">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
