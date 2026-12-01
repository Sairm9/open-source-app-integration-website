import { useEffect, useState } from 'react';
import { supabase, type GuestbookEntry } from '@/lib/supabase';
import { MessagesSquare, Loader2, Send, Trash2 } from 'lucide-react';

export default function Community() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase
      .from('guestbook')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setError('Could not load the board.');
    else setEntries(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const post = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSaving(true);
    const { error: insertError } = await supabase
      .from('guestbook')
      .insert({ name: name.trim() || 'Anonymous', message: message.trim() });
    setSaving(false);
    if (insertError) {
      setError('Could not post your message.');
      return;
    }
    setMessage('');
    load();
  };

  const remove = async (id: string) => {
    await supabase.from('guestbook').delete().eq('id', id);
    load();
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-400 ring-1 ring-emerald-400/40">
          <MessagesSquare size={18} />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl">Community Board</h1>
          <p className="text-sm text-slate-400">An open guestbook — say hi, share a project, leave feedback.</p>
        </div>
      </div>

      <form onSubmit={post} className="glass mt-8 rounded-xl p-5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Write a message…"
          className="mt-3 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            disabled={saving || !message.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 disabled:opacity-50"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
            Post message
          </button>
        </div>
      </form>

      {error && <p className="mt-6 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      {loading ? (
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 size={16} className="animate-spin" /> Loading board…
        </div>
      ) : entries.length === 0 ? (
        <p className="mt-12 text-center text-sm text-slate-500">The board is quiet — post the first message.</p>
      ) : (
        <div className="mt-8 space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="glass group rounded-xl p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/15 text-xs font-semibold text-emerald-300">
                      {entry.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="text-sm font-medium text-white">{entry.name}</span>
                    <span className="text-[11px] text-slate-600">{new Date(entry.created_at).toLocaleString()}</span>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
                    {entry.message}
                  </p>
                </div>
                <button
                  onClick={() => remove(entry.id)}
                  className="shrink-0 rounded-md p-1.5 text-slate-600 opacity-0 transition-opacity hover:bg-white/10 hover:text-rose-400 group-hover:opacity-100"
                  aria-label="Delete message"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
