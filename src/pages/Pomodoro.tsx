import { useEffect, useRef, useState } from 'react';
import { Timer, Pause, Play, RotateCcw, Coffee } from 'lucide-react';

const WORK = 25 * 60;
const BREAK = 5 * 60;

export default function Pomodoro() {
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [secondsLeft, setSecondsLeft] = useState(WORK);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const total = mode === 'work' ? WORK : BREAK;

  useEffect(() => {
    if (!running) return;
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s > 1) return s - 1;
        const nextMode = mode === 'work' ? 'break' : 'work';
        if (mode === 'work') setCompleted((c) => c + 1);
        setMode(nextMode);
        return nextMode === 'work' ? WORK : BREAK;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [running, mode]);

  const reset = () => {
    setRunning(false);
    setMode('work');
    setSecondsLeft(WORK);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const progress = 1 - secondsLeft / total;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/40">
          <Timer size={18} />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl">Pomodoro Timer</h1>
          <p className="text-sm text-slate-400">25 minutes of focus, 5 minutes of rest.</p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center">
        <div className="flex gap-2">
          <button
            onClick={() => { setRunning(false); setMode('work'); setSecondsLeft(WORK); }}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              mode === 'work' ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40' : 'bg-white/5 text-slate-400 ring-1 ring-white/10'
            }`}
          >
            Focus
          </button>
          <button
            onClick={() => { setRunning(false); setMode('break'); setSecondsLeft(BREAK); }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              mode === 'break' ? 'bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/40' : 'bg-white/5 text-slate-400 ring-1 ring-white/10'
            }`}
          >
            <Coffee size={12} /> Break
          </button>
        </div>

        <div className="relative mt-10 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="6" />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={mode === 'work' ? '#34d399' : '#22d3ee'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={2 * Math.PI * 45 * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          </svg>
          <div className="text-center">
            <p className="font-mono text-5xl font-semibold tabular-nums text-white sm:text-6xl">
              {mm}:{ss}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-slate-500">
              {mode === 'work' ? 'Focus session' : 'Break time'}
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <button
            onClick={() => setRunning((r) => !r)}
            className={`inline-flex items-center gap-2 rounded-lg px-7 py-3 text-sm font-semibold transition-colors ${
              mode === 'work'
                ? 'bg-emerald-400 text-emerald-950 hover:bg-emerald-300'
                : 'bg-cyan-400 text-cyan-950 hover:bg-cyan-300'
            }`}
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Sessions completed today: <span className="font-semibold text-emerald-400">{completed}</span>
        </p>
      </div>
    </div>
  );
}
