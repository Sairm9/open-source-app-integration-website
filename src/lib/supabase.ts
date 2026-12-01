import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type AppEntry = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  type: 'builtin' | 'external';
  repo_url: string | null;
  external_url: string | null;
  icon: string;
  created_at: string;
};

export type Note = {
  id: string;
  title: string;
  body: string;
  color: string;
  pinned: boolean;
  created_at: string;
};

export type GuestbookEntry = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};
