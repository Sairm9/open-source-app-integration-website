import { useEffect, useState } from 'react';
import { supabase, type Note } from '@/lib/supabase';
import { Loader2, Plus, Pin, PinOff, Trash2, StickyNote } from 'lucide-react';

const colors = ['emerald', 'cyan', 'amber', 'rose'] as const;
const colorStyles: Record<string, { chip: string; card: string }> = {
  emerald: { chip: 'bg-emerald-400', card: 'border-emerald-400/30' },
  cyan: { chip: 'bg-cyan-400', card: 'border-cyan-400/30' },
  amber: { chip: 'bg-amber-400', card: 'border-amber-400/30' },
  rose: { chip: 'bg-rose-400', card: 'border-rose-400/30' },
};

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [color, setColor] = useState<string>('emerald');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('pinned', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) {
      setError('Could not load notes.');
    } else {
      setNotes(data ?? []);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setSaving(true);
    const { error: insertError } = await supabase
      .from('notes')
      .insert({ title: title.trim(), body: body.trim(), color });
    setSaving(false);
    if (insertError) {
      setError('Could not save that note.');
      return;
    }
    setTitle('');
    setBody('');
    load();
  };

  const togglePin = async (note: Note) => {
    await supabase.from('notes').update({ pinned: !note.pinned }).eq('id', note.id);
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('notes').delete().eq('id', id);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/40">
          <StickyNote size={18} />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl">Notes</h1>
          <p className="text-sm text-slate-400">A shared open notebook — everyone's notes, saved for all.</p>
        </div>
      </div>

      <form onSubmit={add} className="glass mt-8 rounded-xl p-5">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (optional)"
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          placeholder="Write a note…"
          className="mt-3 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
        />
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                aria-label={`Use ${c} color`}
                className={`h-6 w-6 rounded-full transition-transform ${colorStyles[c].chip} ${
                  color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0b0f14] scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              />
            ))}
          </div>
          <button
            type="submit"
            disabled={saving || !body.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 disabled:opacity-50"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
            Add note
          </button>
        </div>
      </form>

      {error && <p className="mt-6 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      {loading ? (
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 size={16} className="animate-spin" /> Loading notes…
        </div>
      ) : notes.length === 0 ? (
        <p className="mt-12 text-center text-sm text-slate-500">No notes yet — write the first one.</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <div
              key={n.id}
              className={`glass rounded-xl border p-5 ${colorStyles[n.color]?.card ?? ''} ${
                n.pinned ? 'ring-1 ring-emerald-400/30' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {n.title && <h3 className="truncate text-sm font-medium text-white">{n.title}</h3>}
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
                    {n.body}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => togglePin(n)}
                    className="rounded-md p-1.5 text-slate-500 hover:bg-white/10 hover:text-emerald-400"
                    aria-label={n.pinned ? 'Unpin note' : 'Pin note'}
                  >
                    {n.pinned ? <Pin size={14} className="fill-emerald-400 text-emerald-400" /> : <PinOff size={14} />}
                  </button>
                  <button
                    onClick={() => remove(n.id)}
                    className="rounded-md p-1.5 text-slate-500 hover:bg-white/10 hover:text-rose-400"
                    aria-label="Delete note"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-slate-600">{new Date(n.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
