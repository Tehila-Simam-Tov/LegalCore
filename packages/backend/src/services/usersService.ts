
import fs from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


//אופציה לגשת לניתוב מכל מקום
const USERS_FILE = path.join(__dirname, '../../data/users.json');
//משתנה לטוקן
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';


//ממשק של משתמש
export interface User {
  id: string;
  username: string;
  passwordHash: string;
}

async function readUsers(): Promise<User[]> {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}


async function writeUsers(users: User[]): Promise<void> {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

export async function registerUser(username: string, password: string): Promise<User | null> {
  const users = await readUsers();
  if (users.find(u => u.username === username)) {
    return null; // משתמש כבר קיים
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser: User = {
    id: Date.now().toString(),
    username,
    passwordHash
  };
  users.push(newUser);
  await writeUsers(users);
  return newUser;
}

export async function authenticateUser(username: string, password: string): Promise<string | null> {
  const users = await readUsers();
  const user = users.find(u => u.username === username);
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
  return token;
}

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

export async function resetPassword(username: string, newPassword: string) {
  const users = await readUsers();
  const index = users.findIndex(user => user.username.trim() === username.trim());

  if (index === -1) return null;

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  users[index].passwordHash = hashedPassword;

  await writeUsers(users);

  // אם את רוצה להחזיר טוקן חדש אחרי עדכון סיסמה:
  const token = jwt.sign({ id: users[index].id, username }, "MySuperSecretKey", { expiresIn: "1h" });

  return { token };
}
