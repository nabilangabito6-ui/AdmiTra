import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://lhzjfqqqxkjqixhqlrcv.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_slTOZs-tI_khP0wENnDgfw_Lut32K7g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);