
import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRole } from '@base-project/shared/src/types';
import { User } from '@base-project/shared/src/types';




//אופציה לגשת לניתוב מכל מקום
const USERS_FILE = path.join(__dirname, '../../data/users.json');





//משתנה לטוקן
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';



// קוראת את כל המשתמשים מקובץ ה-JSON.
async function readUsers(): Promise<User[]> {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    /**if (error.code === 'ENOENT' || error.name === 'SyntaxError') {
     console.warn('users.json לא נמצא או ריק. מאותחל עם מערך ריק.');*/

    return [];
  }
}




//פונקצית כתיבת משתמש - הכנסת משתמש
async function writeUsers(users: User[]): Promise<void> {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}



// מחפשת משתמש לפי כתובת אימייל (לא תלוי רישיות)
export const findUserByEmail = async (email: string): Promise<User | undefined> => {
  const users = await readUsers();
  const searchEmail = email.toLowerCase(); // המרת המייל הנכנס ל-lowercase
  return users.find(user => user.email.toLowerCase() === searchEmail); // השוואה בין שני מיילים ב-lowercase
};




//*** */
/**
 * מוסיף משתמש חדש או מעדכן משתמש קיים ב"מסד הנתונים" מבוסס ה-JSON.
 * @param userData אובייקט המכיל את נתוני המשתמש (googleId, email, name, ולצורך זה גם password).
 * @returns Promise של אובייקט User (החדש או המעודכן).
 */


// מוסיפה משתמש חדש (לרוב מ-Google) או מעדכנת קיים
export const upsertUser = async (userData: {
  googleId: string;
  email: string;
  name: string;
  password?: string;
}): Promise<User> => {
  const users = await readUsers();
  const now = new Date();

 

  const processedEmail = userData.email.toLowerCase(); // המרת המייל הנכנס ל-lowercase כאן
  const existingUserIndex = users.findIndex(
    u => u.email.toLowerCase() === processedEmail // שימוש במייל המעובד
  );

  if (existingUserIndex !== -1) {
    // === משתמש קיים ===
    const existingUser = users[existingUserIndex];

    const updatedUser: User = {
      ...existingUser,
      id: "", // תמיד ריק
      // email: userData.email,
      email: processedEmail,
      username: userData.name,
      updatedAt: now,
      googleId: existingUser.googleId || userData.googleId, // שמור את הקיים, או עדכן אם ריק
      // שומר את הסיסמה הקיימת — לא משנה כלום!
      passwordHash: existingUser.passwordHash,
    };

    users[existingUserIndex] = updatedUser;
    await writeUsers(users);
    return updatedUser;
  } else {
    // === משתמש חדש (כלומר התחברות ראשונה דרך גוגל) ===
    const newUser: User = {
      id: "", // ריק תמיד
      // email: userData.email,
      email: processedEmail,
      username: userData.name,
      passwordHash: userData.email, // רק במקרה הזה: סיסמה = אימייל
      googleId: userData.googleId,
      role: UserRole.USER,
      createdAt: now,
      updatedAt: now,
    };

    users.push(newUser);
    await writeUsers(users);
    return newUser;
  }
};



//*** */


// רושמת משתמש חדש במערכת; מחזירה null אם המייל כבר קיים
export async function registerUser(username: string, email: string, password: string): Promise<User | null> {
  const users = await readUsers();

  // if (users.find(u => u.email === email)) {
  const processedEmail = email.toLowerCase(); // המרת המייל הנכנס ל-lowercase
  if (users.find(u => u.email.toLowerCase() === processedEmail)) { // השוואה למייל שגם הוא ב-lowercase
    return null; // המשתמש כבר קיים
  }

  const passwordHash = password; // אם תשתמשי ב־bcrypt עדכני גם כאן
  const now = new Date();

  const newUser: User = {
    id: "", // ✅ תמיד ריק
    username,
    email: processedEmail, // שמירת המייל באותיות קטנות בלבד
    passwordHash,
    googleId: "", // ✅ אין גוגל ID
    role: UserRole.USER,
    createdAt: now,
    updatedAt: now,
  };

  users.push(newUser);
  await writeUsers(users);
  return newUser;
}






//פונקציית התחברות
export async function loginUser(email: string, password: string): Promise<{ token: string, user: User } | null> {
  // const users = await readUsers();
  // const user = users.find(u => u.email === email);
  const users = await readUsers();
  const loginEmail = email.toLowerCase(); // המרת המייל הנכנס ל-lowercase
  const user = users.find(u => u.email.toLowerCase() === loginEmail); // חיפוש לפי מייל ב-lowercase

  if (!user) return null;

  const isValid = password === user.passwordHash; // אם תחזרי ל-bcrypt שימי לב גם פה
  if (!isValid) return null;

  const token = jwt.sign(
    { id: user.id, username: user.username, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return { token, user };
}









//  מחלצת פרטי משתמש מטוקן JWT.
export async function getUserFromToken(token: string): Promise<User | null> {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { id: string; username: string };
    const users = await readUsers();
    return users.find(u => u.id === payload.id) || null;
  } catch {
    return null;
  }
}



// מאפסת סיסמה למשתמש קיים ומחזירה טוקן חדש
export async function resetPassword(email: string, newPassword: string) {


  const users = await readUsers();
  const searchEmail = email.toLowerCase(); // המרת המייל הנכנס ל-lowercase
  const index = users.findIndex(user => user.email.toLowerCase() === searchEmail); // חיפוש לפי מייל ב-lowercase


  if (index === -1) return null;

  //const hashedPassword = await bcrypt.hash(newPassword, 10);
  const hashedPassword = newPassword;
  users[index].passwordHash = hashedPassword;
  users[index].updatedAt = new Date();


  await writeUsers(users);


  const token = jwt.sign(
    { id: users[index].id, username: users[index].username, email: users[index].email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { token };
}

