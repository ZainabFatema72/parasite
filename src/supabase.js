import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://jgfvhvetivrlwptbtjvj.supabase.co";
const supabaseKey = "sb_publishable_FNq4jwE9o1Gc_w8r0ZGmUQ_E1lMUhIw"; // jo tumne API keys se liya      // 👈 publishable key

export const supabase = createClient(supabaseUrl, supabaseKey);