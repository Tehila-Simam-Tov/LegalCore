// import express from 'express';
// import { findUserByEmail, resetPassword } from '../services/user.service';
// import { generateResetCode, verifyResetCode } from '../services/resetService';
// import { sendResetEmail } from '../utils/email';

// const router = express.Router();

// // נתיב POST לבקשת קוד איפוס סיסמה.
// // מאתר משתמש, מייצר ושולח קוד אימות למייל.
// router.post('/request-reset', async (req, res) => {
//     const { email } = req.body;
//     const user = await findUserByEmail(email);
//     if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });

//     const code = await generateResetCode(email);
//     await sendResetEmail(email, code);

//     res.json({ message: 'קוד נשלח למייל' });
// });

// // נתיב POST לאימות קוד האיפוס.
// // בודק אם הקוד שהוזן תקין.
// router.post('/verify-code', async (req, res) => {
//     const { email, code } = req.body;
//     const valid = await verifyResetCode(email, code);
//     if (!valid) return res.status(400).json({ error: 'קוד שגוי או שפג תוקפו' });
//     res.json({ message: 'הקוד אומת בהצלחה' });
// });

// // נתיב POST לאיפוס הסיסמה בפועל.
// // מעדכן את הסיסמה למשתמש לאחר אימות קוד מוצלח.
// router.post('/reset-password', async (req, res) => {
//     const { email, newPassword } = req.body;
//     const result = await resetPassword(email, newPassword);
//     if (!result) return res.status(400).json({ error: 'שגיאה באיפוס הסיסמה' });
//     res.json({ message: 'הסיסמה אופסה בהצלחה' });
// });

// export default router;












// אחרי עדכון לאותיות קטנות


// import express from 'express';
// // וודאי ששמות השירותים נכונים
// import { findUserByEmail, resetPassword } from '../services/user.service';
// import { generateResetCode, verifyResetCode } from '../services/resetService'; // וודאי שזה השם הנכון של השירות
// import { sendResetEmail } from '../utils/email'; // אם זה המיקום של שירות שליחת המייל

// const router = express.Router();

// // נתיב POST לבקשת קוד איפוס סיסמה.
// // מאתר משתמש, מייצר ושולח קוד אימות למייל.
// router.post('/request-reset', async (req, res) => {
//     const { email } = req.body;
//     const processedEmail = email ? email.toLowerCase() : ''; // *** המרה לאותיות קטנות כאן ***

//     // וודאי שהמייל לא ריק לאחר העיבוד
//     if (!processedEmail) {
//         return res.status(400).json({ error: 'כתובת מייל חסרה.' });
//     }

//     const user = await findUserByEmail(processedEmail);
//     if (!user) {
//         // רצוי להחזיר תגובה כללית למנוע זיהוי מיילים קיימים
//         return res.status(200).json({ message: 'אם כתובת המייל קיימת, קוד איפוס נשלח.' });
//     }

//     try {
//         const code = await generateResetCode(processedEmail);
//         await sendResetEmail(processedEmail, code);
//         res.json({ message: 'קוד נשלח למייל' });
//     } catch (error) {
//         console.error('Error in /request-reset:', error);
//         res.status(500).json({ error: 'שגיאה בעת בקשת קוד איפוס.' });
//     }
// });

// // נתיב POST לאימות קוד האיפוס.
// // בודק אם הקוד שהוזן תקין.
// router.post('/verify-code', async (req, res) => {
//     const { email, code } = req.body;
//     const processedEmail = email ? email.toLowerCase() : ''; // *** המרה לאותיות קטנות כאן ***

//     if (!processedEmail || !code) {
//         return res.status(400).json({ error: 'מייל או קוד חסרים.' });
//     }

//     try {
//         const valid = await verifyResetCode(processedEmail, code);
//         if (!valid) {
//             return res.status(400).json({ error: 'קוד שגוי או שפג תוקפו' });
//         }
//         res.json({ message: 'הקוד אומת בהצלחה' });
//     } catch (error) {
//         console.error('Error in /verify-code:', error);
//         res.status(500).json({ error: 'שגיאה בעת אימות הקוד.' });
//     }
// });

// // נתיב POST לאיפוס הסיסמה בפועל.
// // מעדכן את הסיסמה למשתמש לאחר אימות קוד מוצלח.
// router.post('/reset-password', async (req, res) => {
//     const { email, newPassword } = req.body;
//     const processedEmail = email ? email.toLowerCase() : ''; // *** המרה לאותיות קטנות כאן ***

//     if (!processedEmail || !newPassword) {
//         return res.status(400).json({ error: 'מייל או סיסמה חדשה חסרים.' });
//     }

//     try {
//         const result = await resetPassword(processedEmail, newPassword);
//         if (!result) {
//             return res.status(400).json({ error: 'שגיאה באיפוס הסיסמה. ייתכן שהמשתמש לא נמצא או בעיה אחרת.' });
//         }
//         res.json({ message: 'הסיסמה אופסה בהצלחה' });
//     } catch (error) {
//         console.error('Error in /reset-password:', error);
//         res.status(500).json({ error: 'שגיאה בעת איפוס הסיסמה.' });
//     }
// });

// export default router;













// הקוד שדאג שהמייל נכנס באותיות קטנות וגם שומר את הקודים בטבלה במסד נתונים ולא בגייסון

import express from 'express';
// ודאי ששמות השירותים נכונים ומיקומי הקבצים תקינים.
// הפונקציה sendResetEmail עברה כעת לתוך user.service.ts, אז נביא אותה משם.
import { findUserByEmail, resetPassword, sendResetEmail } from '../services/user.service';
import { generateResetCode, verifyResetCode } from '../services/resetService'; // ייבוא מהשירות החדש

const router = express.Router();

// נתיב POST לבקשת קוד איפוס סיסמה.
// מאתר משתמש, מייצר ושולח קוד אימות למייל.
router.post('/request-reset', async (req, res) => {
    const { email } = req.body;
    // *** המרה לאותיות קטנות כאן - נקודת הכניסה של הבקשה ***
    const processedEmail = email ? email.toLowerCase() : ''; 

    // ודאי שהמייל לא ריק לאחר העיבוד
    if (!processedEmail) {
        return res.status(400).json({ error: 'כתובת מייל חסרה.' });
    }

    try {
        const user = await findUserByEmail(processedEmail);
        if (!user) {
            // רצוי להחזיר תגובה כללית למנוע זיהוי מיילים קיימים (לשיפור אבטחה).
            return res.status(200).json({ message: 'אם כתובת המייל קיימת, קוד איפוס נשלח.' });
        }

        const code = await generateResetCode(processedEmail);
        await sendResetEmail(processedEmail, code); // קריאה ל-sendResetEmail מ-user.service
        res.json({ message: 'קוד נשלח למייל' });
    } catch (error) {
        console.error('Error in /request-reset:', error);
        res.status(500).json({ error: 'שגיאה בעת בקשת קוד איפוס.' });
    }
});

// נתיב POST לאימות קוד האיפוס.
// בודק אם הקוד שהוזן תקין.
router.post('/verify-code', async (req, res) => {
    const { email, code } = req.body;
    // *** המרה לאותיות קטנות כאן ***
    const processedEmail = email ? email.toLowerCase() : ''; 

    if (!processedEmail || !code) {
        return res.status(400).json({ error: 'מייל או קוד חסרים.' });
    }

    try {
        const valid = await verifyResetCode(processedEmail, code);
        if (!valid) {
            return res.status(400).json({ error: 'קוד שגוי או שפג תוקפו' });
        }
        res.json({ message: 'הקוד אומת בהצלחה' });
    } catch (error) {
        console.error('Error in /verify-code:', error);
        res.status(500).json({ error: 'שגיאה בעת אימות הקוד.' });
    }
});

// נתיב POST לאיפוס הסיסמה בפועל.
// מעדכן את הסיסמה למשתמש לאחר אימות קוד מוצלח.
router.post('/reset-password', async (req, res) => {
    const { email, newPassword } = req.body;
    // *** המרה לאותיות קטנות כאן ***
    const processedEmail = email ? email.toLowerCase() : ''; 

    if (!processedEmail || !newPassword) {
        return res.status(400).json({ error: 'מייל או סיסמה חדשה חסרים.' });
    }

    try {
        const result = await resetPassword(processedEmail, newPassword);
        if (!result) {
            return res.status(400).json({ error: 'שגיאה באיפוס הסיסמה. ייתכן שהמשתמש לא נמצא או בעיה אחרת.' });
        }
        res.json({ message: 'הסיסמה אופסה בהצלחה' });
    } catch (error) {
        console.error('Error in /reset-password:', error);
        res.status(500).json({ error: 'שגיאה בעת איפוס הסיסמה.' });
    }
});

export default router;