import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';
import { mockSupabase } from './mock';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const isPlaceholder = !SUPABASE_URL || SUPABASE_URL.includes('placeholder');

export const supabase = isPlaceholder 
  ? (mockSupabase as any)
  : createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        storage: localStorage,
        persistSession: true,
        autoRefreshToken: true,
      }
    });