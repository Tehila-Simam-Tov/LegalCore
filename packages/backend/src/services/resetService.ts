import fs from 'fs/promises';
import path from 'path';

const RESET_CODES_FILE = path.join(__dirname, '../../data/resetCodes.json');

interface ResetEntry {
  email: string;
  code: string;
  createdAt: string;
}

async function readResetCodes(): Promise<ResetEntry[]> {
  try {
    const data = await fs.readFile(RESET_CODES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeResetCodes(codes: ResetEntry[]): Promise<void> {
  await fs.writeFile(RESET_CODES_FILE, JSON.stringify(codes, null, 2), 'utf-8');
}

export async function generateResetCode(email: string): Promise<string> {
  const codes = await readResetCodes();
  const code = Math.floor(100000 + Math.random() * 900000).toString(); // קוד בן 6 ספרות
  const newEntry: ResetEntry = { email, code, createdAt: new Date().toISOString() };

  const filtered = codes.filter(c => c.email !== email);
  filtered.push(newEntry);
  await writeResetCodes(filtered);

  return code;
}

export async function verifyResetCode(email: string, code: string): Promise<boolean> {
  const codes = await readResetCodes();
  const entry = codes.find(c => c.email === email && c.code === code);

  if (!entry) return false;

  const now = new Date();
  const created = new Date(entry.createdAt);
  const diff = (now.getTime() - created.getTime()) / 1000;

  return diff < 600; // תקף לעשר דקות
}
