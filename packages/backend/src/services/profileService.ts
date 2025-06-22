// // import { createClient, SupabaseClient } from '@supabase/supabase-js';
// // import { UserProfile } from '@base-project/shared/src/models/Profile';

// // export class ProfileService {
// //   private readonly tableName = "user_profile";
// //   private supabase: SupabaseClient | null = null;

// //   private getClient(): SupabaseClient {
// //     if (!this.supabase) {
// //       const supabaseUrl = process.env.SUPABASE_URL!;
// //       const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY!;
// //       this.supabase = createClient(supabaseUrl, supabaseKey);
// //     }
// //     return this.supabase;
// //   }

// //   async getUserById(id: string): Promise<UserProfile | null> {
// //     const { data, error } = await this.getClient()
// //       .from(this.tableName)
// //       .select('*')
// //       .eq('user_id', id)
// //       .single();

// //     if (error) return null;
// //     return data;
// //   }

// //   async updateUser(user: UserProfile): Promise<UserProfile> {
// //     const existing = await this.getUserById(user.id);
// //     if (!existing) throw new Error('User not found');

// //     const { data, error } = await this.getClient()
// //       .from(this.tableName)
// //       .update(user)
// //       .eq('user_id', user.id)
// //       .select()
// //       .single();

// //     if (error) throw new Error(error.message);
// //     return data;
// //   }

// //   async deleteUser(id: string): Promise<UserProfile> {
// //     const user = await this.getUserById(id);
// //     if (!user) throw new Error('User not found');

// //     const { data, error } = await this.getClient()
// //       .from(this.tableName)
// //       .delete()
// //       .eq('user_id', id)
// //       .select()
// //       .single();

// //     if (error) throw new Error(error.message);
// //     return data;
// //   }
// // }

// // export const profileService = new ProfileService();
// import { createClient } from '@supabase/supabase-js';
// import { UserProfile } from '@base-project/shared/src/models/Profile'; // תעדכני לנתיב שלך
// import { v4 as uuidv4 } from 'uuid';

// const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!
// );

// const TABLE_NAME = 'user_profiles';

// export async function createProfile(data: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>) {
//   const profile: UserProfile = {
//     ...data,
//     id: uuidv4(),
//     createdAt: new Date(),
//     updatedAt: new Date(),
//   };

//   const { error } = await supabase.from(TABLE_NAME).insert(profile);

//   if (error) throw error;

//   return profile;
// }

// export async function updateProfile(id: string, data: Partial<UserProfile>) {
//   const { error } = await supabase
//     .from(TABLE_NAME)
//     .update({ ...data, updatedAt: new Date() })
//     .eq('id', id);

//   if (error) throw error;
// }

// export async function deleteProfile(id: string) {
//   const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);
//   if (error) throw error;
// }
// import { createClient } from '@supabase/supabase-js';
// import { UserProfile } from '@base-project/shared/src/models/Profile'; 
// import { v4 as uuidv4 } from 'uuid';
// import * as crypto from 'crypto';

// const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!
// );

// const TABLE_NAME = 'user_profiles';

// const secret=[
// process.env.ALGORITHM!,
// process.env.SECRET_KEY!,
// process.env.IV!,
// ]

// // הצפנה
// export function encrypt(text: string): string {
//   const cipher = crypto.createCipheriv( secret[0],secret[0],secret[2]);
//   let encrypted = cipher.update(text, 'utf8', 'hex');
//   encrypted += cipher.final('hex');
//   // מחזירים גם את ה-IV כדי שנוכל לפענח בעתיד
//   return secret[2] + ':' + encrypted;
// }

// // פענוח
// export function decrypt(encrypted: string): string {
//   const [ivHex, encryptedText] = encrypted.split(':');
//   const iv = Buffer.from(ivHex, 'hex');
//   const decipher = crypto.createDecipheriv(secret[0],secret[1], iv);
//   let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
//   decrypted += decipher.final('utf8');
//   return decrypted;
// }

// // דוגמה לשימוש
// const userId = '123456789';
// const encryptedId = encrypt(userId);
// console.log('Encrypted:', encryptedId);

// const decryptedId = decrypt(encryptedId);
// console.log('Decrypted:', decryptedId);
// // export async function createProfile(data: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>) {
// export async function createProfile(data: Omit<UserProfile, | 'createdAt' | 'updatedAt'>) {
  
//   const profile: UserProfile = {
//     ...data,
//     ...data.userId=encrypt(...data.userId),
//     createdAt: new Date(),
//     updatedAt: new Date(),
//   };
//   console.log(profile.userId);

//   const { error } = await supabase.from(TABLE_NAME).insert(profile);

//   if (error) throw error;

//   return profile;
// }

// export async function updateProfile(id: string, data: Partial<UserProfile>) {
//   const { error } = await supabase
//     .from(TABLE_NAME)
//     .update({ ...data, updatedAt: new Date() })
//     .eq('use_id', id);

//   if (error) throw error;
// }

// export async function deleteProfile(id: string) {
//   const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);
//   if (error) throw error;
// }
import { createClient } from '@supabase/supabase-js';
import { UserProfile } from '@base-project/shared/src/models/Profile';
import { UUID } from 'crypto';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const TABLE_NAME = 'user_profile';

// יצירת פרופיל חדש
// export async function createProfile(data: Omit<UserProfile, 'created_at' | 'updated_at'>) {
//   const userId = data.user_id;
//   if (!userId) throw new Error("Missing user_id");

//   const profile: UserProfile = {
//     ...data,
//     user_id: userId, // אין הצפנה!
//     created_at: new Date(),
//     updated_at: new Date(),
//   };

//   const { error } = await supabase.from(TABLE_NAME).insert([profile]);
//   if (error) throw error;

//   return profile;
// }

// עדכון פרופיל לפי user_id
// export async function updateProfile(id: UUID, data: Partial<UserProfile>) {
//   const exists = await supabase
//   .from(TABLE_NAME)
//   .select('*')
//   .eq('user_id', id);

// if (!exists.data || exists.data.length === 0) {
//   console.warn('No record found with user_id:', id);
// }
//   if (!isValidUUID(id)) throw new Error("Invalid UUID format");
//   console.log(data);
//   const { error } = await supabase
//     .from(TABLE_NAME)
//     .update({ ...data, updated_at: new Date() })
//     .eq('user_id', id)
//      .select();

//   if (error) throw error;
// }


export async function updateProfile(id: UUID, data: Partial<UserProfile>) {
  console.log("🔄 מבצע עדכון פרופיל...");
  console.log("🔑 ID שהתקבל:", id);
  console.log("✅ UUID תקף?", isValidUUID(id));
  console.log("📦 נתונים לעדכון:", data);

  // בדיקה: האם ה־ID תקף כ־UUID?
  if (!isValidUUID(id)) {
    console.warn("⚠️ אזהרה: ID אינו UUID תקף. ייתכן שלא תתבצע התאמה בטבלה.");
  }

  // שלב 1: בדיקת קיום שורה בטבלה עם אותו user_id
  const { data: existingRows, error: fetchError } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('user_id', id);

  if (fetchError) {
    console.error("❌ שגיאת שליפה:", fetchError.message);
    throw fetchError;
  }

  console.log("🔍 נמצאו שורות קיימות עם user_id?", existingRows?.length);

  if (!existingRows || existingRows.length === 0) {
    console.warn("⚠️ לא נמצאה שורה עם user_id:", id);
    return { success: false, message: 'לא נמצא פרופיל עם user_id הזה.' };
  }

  // שלב 2: ביצוע עדכון
  const { error: updateError } = await supabase
    .from(TABLE_NAME)
    .update({ ...data, updated_at: new Date() })
    .eq('user_id', id);

  if (updateError) {
    console.error("❌ שגיאת עדכון:", updateError.message);
    throw updateError;
  }

  console.log("✅ העדכון בוצע בהצלחה!");
  return { success: true };
}

// מחיקת פרופיל לפי user_id
export async function deleteProfile(id: UUID) {
  if (!isValidUUID(id)) throw new Error("Invalid UUID format");

  const { error } = await supabase.from(TABLE_NAME).delete().eq('user_id', id);
  if (error) throw error;
}

// בדיקת תוקף UUID
function isValidUUID(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}
export const getProfileByIdService = async (userId: string): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from('user_profile')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Supabase error:', error.message);
    return null;
  }

  return data as UserProfile;
};