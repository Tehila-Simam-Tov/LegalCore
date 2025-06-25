import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// בדיקת קיום משתנים
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase configuration. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your environment variables.');
}

// יצירת לקוח Supabase מבלי לחשוף מפתחות בקוד
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);