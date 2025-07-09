import { createClient } from '@supabase/supabase-js';
import { Profile } from '@base-project/shared/src/models/Profile';

// 🌍 הגדרות סביבתיות - משיכת משתנים מה-Environment
// Environment variables for Supabase
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const TABLE_NAME = 'profile';


// 🔐 יצירת קליינט רגיל עם טוקן עבור משתמש מאומת
// Create a Supabase client with user access token (for authenticated users)
function createSupabaseClientWithToken(token: string) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${token}`, // הוספת טוקן לכותרת
      },
    },
  });
}

// 👑 יצירת קליינט אדמין עם מפתח שירות - לשימוש שרת בלבד
// Create Supabase Admin client with service role key (server-side only)
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// ------------------------------------------------------------------
// 👑 פונקציות ניהול פרופילים (ADMIN) - להרצה מהשרת בלבד
// Admin Profile Functions - For server-side use only
// ------------------------------------------------------------------



// יצירת פרופיל חדש כ-admin
// Create a new user profile (admin)
export async function createProfileAdmin(data: Partial<Profile>) {
  const { error } = await supabaseAdmin
    .from(TABLE_NAME)
    .insert([{ ...data, created_at: new Date().toISOString() }]);

  if (error) throw error;
  return { success: true };
}

// עדכון פרופיל קיים לפי user_id
// Update existing user profile by user_id (admin)
export async function updateProfileAdmin(userId: string, data: Partial<Profile>) {
  const { error } = await supabaseAdmin
    .from(TABLE_NAME)
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

// מחיקת פרופיל לפי user_id
// Delete user profile by user_id (admin)
export async function deleteProfileAdmin(userId: string) {
  const { error } = await supabaseAdmin
    .from(TABLE_NAME)
    .delete()
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

// שליפת פרופיל בודד לפי ID
// Get a single user profile by ID (admin)
export async function getProfileByIdAdmin(userId: string): Promise<Profile | null> {
  const { data, error } = await supabaseAdmin
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error(`⚠️ שגיאה בשליפת פרופיל ID: ${userId}`, error.message);
    return null;
  }

  return {
    ...data,
    created_at: new Date(data.created_at),
    updated_at: data.updated_at ? new Date(data.updated_at) : null,
  } as Profile;
}

// שליפת כל הפרופילים בטבלה
// Get all user profiles (admin)
export async function getAllProfilesAdmin(): Promise<Profile[]> {
  const { data, error } = await supabaseAdmin
    .from(TABLE_NAME)
    .select('*');

  if (error) throw error;

  return data.map((profile) => ({
    ...profile,
    created_at: new Date(profile.created_at),
    updated_at: profile.updated_at ? new Date(profile.updated_at) : null,
  })) as Profile[];
}

// ------------------------------------------------------------------
// 🔐 פונקציות למשתמשים מאומתים (עם Access Token)
// Authenticated user functions (with access token)
// ------------------------------------------------------------------

// עדכון פרופיל ע"י משתמש מאומת
// Update profile by authenticated user
export async function updateProfileUser(userId: string, data: Partial<Profile>, accessToken: string) {
  const supabase = createSupabaseClientWithToken(accessToken);

  // בדיקה אם הפרופיל קיים לפני עדכון
  // Check if the profile exists before updating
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

// מחיקת פרופיל ע"י המשתמש עצמו
// Delete profile by authenticated user
export async function deleteProfileUser(userId: string, accessToken: string) {
  const supabase = createSupabaseClientWithToken(accessToken);

  const { error } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq('user_id', userId);

  if (error) throw error;
  return { success: true };
}

// שליפת פרופיל ע"י המשתמש עצמו
// Get profile by authenticated user
export async function getProfileByIdService(userId: string, accessToken: string): Promise<Profile | null> {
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
  } as Profile;
}

// יצירת פרופיל ע"י המשתמש (כאשר נרשם/מתחבר לראשונה)
// Create profile by authenticated user (e.g., on signup)
export async function createProfileUser(data: Partial<Profile>, accessToken: string) {
  const supabase = createSupabaseClientWithToken(accessToken);

  const { error } = await supabase
    .from(TABLE_NAME)
    .insert([{ ...data, created_at: new Date().toISOString() }]);

  if (error) throw error;
  return { success: true };
}
