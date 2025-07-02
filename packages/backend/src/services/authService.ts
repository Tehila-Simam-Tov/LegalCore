// backend/src/services/authService.ts

import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { upsertUser } from '../services/user.service';
import bcrypt from 'bcryptjs';

// Google Client ID validation.
if (!process.env.GOOGLE_CLIENT_ID) {
    console.error('ERROR: GOOGLE_CLIENT_ID est non definitum in .env archivo pro authService!');
    process.exit(1);
}
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID as string);

// JWT Secret validation.
if (!process.env.JWT_SECRET) {
    console.error('ERROR: JWT_SECRET est non definitum in .env archivo pro authService!');
    process.exit(1);
}
const JWT_SECRET = process.env.JWT_SECRET as string;

// הגדרת מבנה הנתונים עבור אובייקט משתמש לצורך אימות.
// User data interface definition.
interface UserAuthData {
    id: string;
    email: string;
    name: string;
    password: string;
    emailVerified?: boolean;
}

/**
 * Functio principalis ad processus authentificationis Google ID Token, nunc inclusa interactione cum DB.
 * Hoc verificat ID Token, extrahit informationes usoris, processus usorem in DB (addit/renovat), et creat JWT.
 * @param {string} googleIdToken ID Token receptum a Frontend post nexum Google.
 * @returns {Promise<{ user: UserAuthData, token: string }>} Obiectum continens informationes usoris (ex DB) et JWT generatum.
 * @throws {Error} Si authentificatio deficit, notitia deficit, vel est error generalis servitoris.
 */
export const verifyGoogleTokenAndCreateJwt = async (googleIdToken: string) => {
    try {
        // 1. Verifying the ID Token with Google servers
        // אימות טוקן הזיהוי מול שרתי גוגל כדי לוודא את תקינותו.
        const ticket = await client.verifyIdToken({
            idToken: googleIdToken,
            audience: process.env.GOOGLE_CLIENT_ID as string,
        });

        // 2. Extracting user information from the token's payload
        // חילוץ פרטי המשתמש מהטוקן המאומת (לדוגמה: id, אימייל, שם).
        const payload = ticket.getPayload();

        // בדיקה שפרטי משתמש קריטיים קיימים בטוקן.
        if (!payload || !payload.sub || !payload.email || !payload.name) {
            console.error('Critical user information missing from Google ID token payload:', payload);
            throw new Error('Critical user information missing from Google ID token payload.');
        }

        const googleId = payload.sub;
        // const email = payload.email;
        const email = payload.email.toLowerCase(); // המרת המייל לאותיות קטנות מיד עם קבלתו מגוגל
        const name = payload.name;
        const emailVerified = payload.email_verified;

        // *** 3. הוספת הלוגיקה של בדיקה והוספה/עדכון של המשתמש במסד הנתונים מבוסס JSON ***
        // כששולחים ל-upsertUser, אנחנו יכולים לכלול את הסיסמה (שהיא המייל).

        // עדכון או יצירת רשומת משתמש במסד הנתונים.
        const userRecord = await upsertUser({ googleId, email, name, password: email });



        console.log('Google user successfully verified and processed with JSON DB:', userRecord.email);

        // 4. Creating a JWT (JSON Web Token) for the user
        // יצירת טוקן JWT עבור המשתמש המאומת, שישמש לאימות בבקשות עתידיות.
        const jwtToken = jwt.sign(
            {
                id: userRecord.id,
                email: userRecord.email,
                username: userRecord.username
            },
            JWT_SECRET,
            {
                expiresIn: '7d'// הטוקן מגדר ל7 ימים
            }
        );

        // 5. Returning the results (including password from userRecord)
        // החזרת אובייקט המכיל את פרטי המשתמש ואת טוקן ה-JWT.
        return {
            user: {
                id: userRecord.id,
                email: userRecord.email,
                username: userRecord.username,
                emailVerified: emailVerified,
            },
            token: jwtToken
        };

    } catch (error: any) {
        // טיפול בשגיאות שעלולות להתרחש במהלך תהליך האימות או הטיפול בנתונים.
        console.error('Error in authService.verifyGoogleTokenAndCreateJwt:', error);
        throw error;
    }
};
