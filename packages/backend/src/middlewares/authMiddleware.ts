// backend/src/middleware/authMiddleware.ts

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'; // <--- הוסף/הוסיפי שורה זו אם לא קיימת

dotenv.config(); // <--- הוסף/הוסיפי שורה זו אם לא קיימת. טוען משתני סביבה.

const JWT_SECRET = process.env.JWT_SECRET;

// בדיקה חיונית לוודא ש-JWT_SECRET מוגדר.
if (!JWT_SECRET) {
    console.error('ERROR: JWT_SECRET is not defined in .env file for authMiddleware!');
    process.exit(1); // יציאה מהתהליך אם המשתנה הקריטי חסר
}

// הגדרת ממשק (Interface) למבנה של ה-payload בתוך ה-JWT שלנו.
interface DecodedToken {
    id: string; // ה-ID של המשתמש (בדוגמה שלנו, googleId)
    email: string;
    name?: string;
    iat: number; // Issued At (זמן יצירת הטוקן)
    exp: number; // Expiration Time (זמן תפוגת הטוקן)
}

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access Denied: No Token Provided!' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
        (req as any).user = decoded;
        next();
    } catch (error: any) {
        console.error('JWT Verification Error:', error);
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token Expired.' });
        }
        return res.status(403).json({ message: 'Invalid Token!' });
    }
};

export default authMiddleware;
