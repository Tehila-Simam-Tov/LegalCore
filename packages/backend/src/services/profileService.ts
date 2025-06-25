import { createClient } from '@supabase/supabase-js';
import { UserProfile } from '@base-project/shared/src/models/Profile';


const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const TABLE_NAME = 'user_profile';

// --- קליינט רגיל עם טוקן (למשתמש מאומת) ---
function createSupabaseClientWithToken(token: string) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  });
}

// --- קליינט Admin עם מפתח שירות (רק בצד שרת!) ---
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// ------------------------------------------------------------------
// 👑 ADMIN (ללא טוקן) - לשימוש בשרת בלבד
// ------------------------------------------------------------------


export async function updateProfileAdmin(userId: string, data: Partial<UserProfile>) {
  const { error } = await supabaseAdmin
    .from(TABLE_NAME)
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

export async function deleteProfileAdmin(userId: string) {
  const { error } = await supabaseAdmin
    .from(TABLE_NAME)
    .delete()
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

// ------------------------------------------------------------------
// 🔐 עם Access Token (כאשר המשתמש מחובר)
// ------------------------------------------------------------------

export async function updateProfileUser(userId: string, data: Partial<UserProfile>, accessToken: string) {
  const supabase = createSupabaseClientWithToken(accessToken);

  const { data: existing, error: fetchError } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', userId);

  if (fetchError) throw fetchError;
  if (!existing || existing.length === 0) return { success: false, message: 'Profile not found' };

  const { error: updateError } = await supabase
    .from(TABLE_NAME)
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('user_id', userId);

  if (updateError) throw updateError;
  return { success: true };
}

export async function deleteProfileUser(userId: string, accessToken: string) {
  const supabase = createSupabaseClientWithToken(accessToken);

  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

export async function getProfileByIdService(userId: string, accessToken: string): Promise<UserProfile | null> {
  const supabase = createSupabaseClientWithToken(accessToken);

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('❌ שגיאת שליפה:', error.message);
    return null;
  }

  return {
    ...data,
    created_at: new Date(data.created_at),
    updated_at: new Date(data.updated_at),
  } as UserProfile;
}
