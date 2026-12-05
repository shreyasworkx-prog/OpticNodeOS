import { createClient } from '@supabase/supabase-js';
import type { LeadInsert } from './lead-submission';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export async function insertLead(lead: LeadInsert): Promise<void> {
  if (!supabase) {
    throw new Error('VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required.');
  }

  const { error } = await supabase.from('leads').insert(lead);
  if (error) throw error;
}
