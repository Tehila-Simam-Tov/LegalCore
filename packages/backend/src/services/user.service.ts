
import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


//אופציה לגשת לניתוב מכל מקום
const USERS_FILE = path.join(__dirname, '../../data/users.json');

//**//const USERS_FILE_PATH = path.join(__dirname, '..', '..', 'users.json');


//אנחנו צריכות להבין מה קורה פה???
//משתנה לטוקן
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';


//ממשק של משתמש
export interface User {
  id: string;
  //**//name:
  username: string;
  email: string; // ✅ נוספה שורה זו - שדה אימייל אופציונלי למשתמ
  //**passwor
  passwordHash: string;

}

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



//*** */
/**
 * מחפש משתמש קיים לפי כתובת האימייל שלו.
 */
export const findUserByEmail = async (email: string): Promise<User | undefined> => {
  const users = await readUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};
//** */



//*** */
/**
 * מוסיף משתמש חדש או מעדכן משתמש קיים ב"מסד הנתונים" מבוסס ה-JSON.
 * @param userData אובייקט המכיל את נתוני המשתמש (googleId, email, name, ולצורך זה גם password).
 * @returns Promise של אובייקט User (החדש או המעודכן).
 */
export const upsertUser = async (userData: { googleId: string, email: string, name: string, password?: string }): Promise<User> => { // <--- טיפוס userData עודכן לקבל password אופציונלי
  const users = await readUsers();
  const existingUserIndex = users.findIndex(u => u.email.toLowerCase() === userData.email.toLowerCase());

  if (existingUserIndex !== -1) {
    // *** מקרה 1: המשתמש כבר קיים (עדכון) ***
    const updatedUser: User = {
      id: users[existingUserIndex].id, // שומרים את ה-ID הקיים
      email: userData.email,           // מעדכן אימייל
      username: userData.name,              // מעדכן שם
      passwordHash: users[existingUserIndex].passwordHash // <--- שומרים את הסיסמה הקיימת. לא מעדכנים אותה כאן אוטומטית.
    };
    // אם userData מכיל סיסמה חדשה (מה שכרגע לא יקרה בתהליך ההתחברות מגוגל), אפשר לעדכן:
    if (userData.password) {
        updatedUser.passwordHash = userData.password;
    }

    users[existingUserIndex] = updatedUser;
    await writeUsers(users);
    console.log(`משתמש ${userData.email} עודכן ב-users.json`);
    return updatedUser;
  } else {
    // *** מקרה 2: המשתמש אינו קיים (הוספה) ***
    const newUser: User = {
      id: userData.googleId, // ה-googleId הנכנס נשמר בשדה 'id'
      email: userData.email,
      username: userData.name,
      passwordHash: userData.email // <--- שינוי כאן: הסיסמה היא האימייל שלו
    };
    users.push(newUser);
    await writeUsers(users);
    console.log(`משתמש חדש ${userData.email} נוסף ל-users.json`);
    return newUser;
  }
};

//*** */






// שינוי רק את פונקצית הרשמה פונקצית הרשמה
export async function registerUser(username: string,  email: string,  password: string,  ): Promise<User | null> {
  const users = await readUsers();
  if (users.find(u => u.email=== email)) {
    return null; // משתמש כבר קיים
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser: User = {
    id: Date.now().toString(),
    username,
    email ,
    //passwordHash,
    passwordHash: password, // שמירה של הסיסמה כטקסט רגיל
  };
  users.push(newUser);
  await writeUsers(users);
  return newUser;
}



// //פונקצית התחברות 
// export async function loginUser(email: string, password: string): Promise<string | null> {
  
//   const users = await readUsers();
//   const user = users.find(u => u.email === email); // ✅ חיפוש לפי אימייל
//   if (!user) return null;

//   //const isValid = await bcrypt.compare(password, user.passwordHash);
   
//   const isValid = password === user.passwordHash;

//   if (!isValid) return null;
  
//   const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
//   return token;
// }




export async function loginUser(email: string, password: string): Promise<{ token: string, user: User } | null> {
  const users = await readUsers();
  const user = users.find(u => u.email === email);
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









//כדאי להבין מה יש פה???
export async function getUserFromToken(token: string): Promise<User | null> {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { id: string; username: string };
    const users = await readUsers();
    return users.find(u => u.id === payload.id) || null;
  } catch {
    return null;
  }
}


//איפוס סיסמא

export async function resetPassword(email: string, newPassword: string) {
  const users = await readUsers();
  const index = users.findIndex(user => user.email.trim() === email.trim());

  if (index === -1) return null;

  //const hashedPassword = await bcrypt.hash(newPassword, 10);
   const hashedPassword = newPassword;
  users[index].passwordHash = hashedPassword;

  await writeUsers(users);

  //החזרת טוקן חדש אחרי איפוס הסיסמא
  const token = jwt.sign(
    { id: users[index].id, username: users[index].username, email: users[index].email },
    JWT_SECRET,
     { expiresIn: "1h" }
   );

  return { token };
}

