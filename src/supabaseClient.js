import { createClient } from '@supabase/supabase-js';

// Ganti dengan URL dan Key milikmu
const supabaseUrl = 'https://hzjfqqqxkjqixhqlrcv.supabase.co'; 
const supabaseAnonKey = 'sb_publishable_slTOZs-tI_khP0wENnDgfw_Lut32K7g'; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);