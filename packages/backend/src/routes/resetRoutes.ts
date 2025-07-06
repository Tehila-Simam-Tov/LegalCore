import express from 'express';
import { findUserByEmail, resetPassword } from '../services/user.service';
import { generateResetCode, verifyResetCode } from '../services/resetService';
import { sendResetEmail } from '../utils/email';

const router = express.Router();

// נתיב POST לבקשת קוד איפוס סיסמה.
// מאתר משתמש, מייצר ושולח קוד אימות למייל.
router.post('/request-reset', async (req, res) => {
    const { email } = req.body;
    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ error: 'משתמש לא נמצא' });

    const code = await generateResetCode(email);
    await sendResetEmail(email, code);

    res.json({ message: 'קוד נשלח למייל' });
});

// נתיב POST לאימות קוד האיפוס.
// בודק אם הקוד שהוזן תקין.
router.post('/verify-code', async (req, res) => {
    const { email, code } = req.body;
    const valid = await verifyResetCode(email, code);
    if (!valid) return res.status(400).json({ error: 'קוד שגוי או שפג תוקפו' });
    res.json({ message: 'הקוד אומת בהצלחה' });
});

// נתיב POST לאיפוס הסיסמה בפועל.
// מעדכן את הסיסמה למשתמש לאחר אימות קוד מוצלח.
router.post('/reset-password', async (req, res) => {
    const { email, newPassword } = req.body;
    const result = await resetPassword(email, newPassword);
    if (!result) return res.status(400).json({ error: 'שגיאה באיפוס הסיסמה' });
    res.json({ message: 'הסיסמה אופסה בהצלחה' });
});

export default router;