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

// User data interface definition.
interface UserAuthData {
    id: string;
    email: string;
    name: string;
    password: string; // <--- שינוי כאן: הוספת שדה סיסמה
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
        const ticket = await client.verifyIdToken({
            idToken: googleIdToken,
            audience: process.env.GOOGLE_CLIENT_ID as string,
        });

        // 2. Extracting user information from the token's payload
        const payload = ticket.getPayload();

        if (!payload || !payload.sub || !payload.email || !payload.name) {
            console.error('Critical user information missing from Google ID token payload:', payload);
            throw new Error('Critical user information missing from Google ID token payload.');
        }

        const googleId = payload.sub;
        const email = payload.email;
        const name = payload.name;
        const emailVerified = payload.email_verified;

        // *** 3. הוספת הלוגיקה של בדיקה והוספה/עדכון של המשתמש במסד הנתונים מבוסס JSON ***
        // כששולחים ל-upsertUser, אנחנו יכולים לכלול את הסיסמה (שהיא המייל).

        const userRecord = await upsertUser({ googleId, email, name, password: email }); // <--- שינוי כאן: העברת password: email



        console.log('Google user successfully verified and processed with JSON DB:', userRecord.email);

        // 4. Creating a JWT (JSON Web Token) for the user
        const jwtToken = jwt.sign(
            {
                id: userRecord.id,
                email: userRecord.email,
                username: userRecord.username
            },
            JWT_SECRET,
            {
                expiresIn: '7d'
            }
        );

        // 5. Returning the results (including password from userRecord)
        return {
            user: {
                id: userRecord.id,
                email: userRecord.email,
                //name: userRecord.username,
                username: userRecord.username, // ← משנה מ-name ל-username
                // password: userRecord.passwordHash, // <--- שינוי כאן: החזרת שדה הסיסמה
                emailVerified: emailVerified,
            },
            token: jwtToken
        };

    } catch (error: any) {
        console.error('Error in authService.verifyGoogleTokenAndCreateJwt:', error);
        throw error;
    }
};
