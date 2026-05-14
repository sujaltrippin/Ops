import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

// Mock mode if variables aren't set
export const isMockMode = !supabaseUrl || !supabaseAnonKey;

export const supabase = isMockMode 
  ? null 
  : createClient(supabaseUrl, supabaseAnonKey);
