import { UserRole } from './enums';

export interface User {
  id: string;
  email: string;
  google_id: string;
  role: UserRole;
  created_at: string; // תאריך ISO
  updated_at: string;
}