import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, type AppEntry } from '@/lib/supabase';
import { getIcon } from '@/lib/icons';
import { Search, ExternalLink, ArrowUpRight, Plus, X, Loader2 } from 'lucide-react';

function AppCard({ app }: { app: AppEntry }) {
  const Icon = getIcon(app.icon);
  const isBuiltin = app.type === 'builtin';
  const href = isBuiltin ? `/${app.slug}` : app.external_url ?? '#';

  return (
    <a
      href={href}
      target={isBuiltin ? undefined : '_blank'}
      rel={isBuiltin ? undefined : 'noreferrer'}
      className="group glass relative flex flex-col rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-emerald-500/5"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/5 text-emerald-400 ring-1 ring-white/10 group-hover:ring-emerald-400/40">
          <Icon size={20} />
        </span>
        {isBuiltin ? (
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/30">
            Built-in
          </span>
        ) : (
          <ArrowUpRight size={16} className="text-slate-500 transition-colors group-hover:text-emerald-400" />
        )}
      </div>
      <h3 className="mt-4 text-base">{app.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">{app.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-500">{app.category}</span>
        {isBuiltin && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 opacity-0 transition-opacity group-hover:opacity-100">
            Open app <ExternalLink size={12} />
          </span>
        )}
      </div>
    </a>
  );
}

const emptyForm = { slug: '', name: '', description: '', category: 'General', external_url: '' };

export default function Apps() {
  const [apps, setApps] = useState<AppEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data, error } = await supabase.from('apps').select('*').order('created_at');
    if (error) {
      setError('Could not load the app directory.');
      setLoading(false);
      return;
    }
    setApps(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(apps.map((a) => a.category))).sort()],
    [apps]
  );

  const filtered = useMemo(
    () =>
      apps.filter(
        (a) =>
          (category === 'All' || a.category === category) &&
          (a.name.toLowerCase().includes(query.toLowerCase()) ||
            a.description.toLowerCase().includes(query.toLowerCase()))
      ),
    [apps, query, category]
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.slug.trim()) return;
    setSaving(true);
    const { error: insertError } = await supabase.from('apps').insert({
      slug: form.slug.trim().toLowerCase().replace(/\s+/g, '-'),
      name: form.name.trim(),
      description: form.description.trim() || 'An open-source app in the directory.',
      category: form.category.trim() || 'General',
      type: 'external',
      external_url: form.external_url.trim() || null,
      icon: 'AppWindow',
    });
    setSaving(false);
    if (insertError) {
      setError('Could not add that app — the slug may already be taken.');
      return;
    }
    setForm(emptyForm);
    setShowForm(false);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl">App directory</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
            Built-in sub-apps run right here. Everything else connects you straight out to open
            projects across the web — and you can register your own.
          </p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-300"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Cancel' : 'Add an app'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="glass mt-6 grid gap-4 rounded-xl p-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-slate-400">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="My Open Tool"
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400">Slug (unique)</label>
            <input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="my-open-tool"
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-slate-400">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={2}
              placeholder="What does your app do?"
              className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400">Category</label>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400">URL</label>
            <input
              value={form.external_url}
              onChange={(e) => setForm({ ...form, external_url: e.target.value })}
              placeholder="https://…"
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 disabled:opacity-50"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              Add to directory
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps…"
            className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-emerald-400/50 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === c
                  ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40'
                  : 'bg-white/5 text-slate-400 ring-1 ring-white/10 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}

      {loading ? (
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Loader2 size={16} className="animate-spin" /> Loading directory…
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-slate-500">
          No apps match your search yet — be the first to add one.
        </p>
      )}

      {filtered.some((a) => a.type === 'builtin') && (
        <p className="mt-6 text-center text-sm text-slate-500">
          Looking for a quick start?{' '}
          <Link to="/notes" className="text-emerald-400 hover:underline">Open a built-in sub-app</Link>.
        </p>
      )}
    </div>
  );
}
