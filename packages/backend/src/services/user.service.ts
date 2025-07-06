import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRole } from '@base-project/shared/src/types';
import { User } from '@base-project/shared/src/types';
import { v4 as uuidv4 } from 'uuid';
import { createClient } from '@supabase/supabase-js';
const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY!);
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const TABLE_NAME = 'users';
//אנחנו צריכות להבין מה קורה פה???
//משתנה לטוקן
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
//*** */
/**
 * מחפש משתמש קיים לפי כתובת הID שלו.
 */
export const findUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();
    if (error) throw error;
    return data || null;
  } catch (error) {
    console.error('Error in findUserById:', error);
    return null;
  }
};
/**
 * מוסיף משתמש חדש או מעדכן משתמש קיים ב"מסד הנתונים" מבוסס ה-JSON.
 * @param userData אובייקט המכיל את נתוני המשתמש (googleId, email, name, ולצורך זה גם password).
 * @returns Promise של אובייקט User (החדש או המעודכן).
 */
export const upsertUser = async (userData: {
  googleId: string;
  email: string;
  name: string;
   password?: string;
}): Promise<{ user: User; }> => {
  const now = new Date().toISOString();
  // בדיקה אם המשתמש כבר קיים
  const { data: existingUser, error: fetchError } = await supabase
    .from('users')
    .select('*')
    .eq('email', userData.email)
    .maybeSingle();
  if (fetchError) throw fetchError;
  let user: User;
  if (existingUser) {
  const updateData: any = {
    username: userData.name,
    updated_at: now,
    google_id: existingUser.google_id || userData.googleId,
  };
  if (userData.password) {
    updateData.password_hash = await bcrypt.hash(userData.password, 10);
  }
  const { data: updatedUser, error: updateError } = await supabase
    .from('users')
    .update(updateData)
    .eq('id', existingUser.id)
    .select()
    .single()
    if (updateError) throw updateError;
    user = updatedUser;
  } else {
    // === משתמש חדש ===
    const passwordHash = await bcrypt.hash(userData.email, 10); // סיסמה "מדומה"
    const newUser = {
      id: uuidv4(),
      email: userData.email,
      username: userData.name,
      password_hash: passwordHash,
      google_id: userData.googleId,
      role: UserRole.USER,
      created_at: now,
      updated_at: now,
    };
    const { data: insertedUser, error: insertError } = await supabase
      .from('users')
      .insert(newUser)
      .select()
      .single();
    if (insertError) throw insertError;
    user = insertedUser;
  }
  return { user };
};
//*** הרשמה*/
export async function registerUser(
  username: string,
  email: string,
  password: string
): Promise<any | null> {
  try {
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();
    if (fetchError) throw fetchError;
    if (existingUser) return null;
    const now = new Date().toISOString();
    const password_hash = await bcrypt.hash(password, 10);
    const userToSave = {
      id: uuidv4(),
      email,
      username,
      password_hash, // לשימוש ב-JSON
      google_id: null,
      role: UserRole.USER,
      created_at: new Date(now),
      updated_at: new Date(now),
    };
    // הוספה ל-Supabase
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert({
        ...userToSave,
        password_hash: password_hash,
        google_id: '',
        created_at: now,
        updated_at: now,
      })
      .select()
      .single();
    if (insertError) throw insertError;
    ;
    return newUser;
  } catch (error) {
    console.error('Error in registerUser:', error);
    throw error;
  }
}
//התחברות
export async function loginUser(email: string, password: string): Promise<{ token: string, user: User } | null> {
  try {
    // מחפש משתמש לפי אימייל בדאטה
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();
    if (error) throw error;
    if (!user) return null;
    // בדיקת סיסמה עם הצפנה
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) return null;
    // יצירת טוקן
    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    return { token, user };
  } catch (error) {
    console.error('Error in loginUser:', error);
    return null;
  }
}
//חיפוש משתמש על פי טוקן
export async function getUserFromToken(token: string): Promise<User | null> {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { id: string; username?: string };
    // חיפוש משתמש ב-Supabase לפי id מתוך הטוקן
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', payload.id)
      .maybeSingle();
    if (error) throw error;
    return data || null;
  } catch (error) {
    console.error('Error in getUserFromToken:', error);
    return null;
  }
}
//איפוס סיסמא
export async function resetPassword(email: string, newPassword: string) {
  const { data: user, error: fetchError } = await supabase
    .from('users')
    .select('*')
    .ilike('email', email)
    .maybeSingle();
  if (fetchError) throw fetchError;
  if (!user) return null;
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  const { data: updatedUser, error: updateError } = await supabase
    .from('users')
    .update({
      password_hash: hashedPassword,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id)
    .select()
    .single();
  if (updateError) throw updateError;
  // החזרת טוקן חדש
  const token = jwt.sign(
    {
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
    },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
  return { token };
}
import nodemailer from 'nodemailer';
export async function sendResetEmail(to: string, code: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  try { // <--- התחלת בלוק try
    await transporter.sendMail({
      from: `"JustLawIsrael" <${process.env.EMAIL_USER}>`, // נשאר "JustLawIsrael" כי זו זהות השולח
      to,
      subject: 'Password Reset Code', // שונה לאנגלית
      text: `Hello! Your password reset verification code is: ${code}. It is valid for 10 minutes.`, // שונה לאנגלית
    });
    console.log('Email sent successfully to:', to); // הודעת הצלחה
  } catch (error) { // <--- התחלת בלוק catch
    console.error('Failed to send email. Error details:', error); // הדפסת השגיאה המלאה
    throw error; // זרוק את השגיאה מחדש
  }
}