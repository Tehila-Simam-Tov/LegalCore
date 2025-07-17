// packages/backend/src/routes/receipt.ts
import { Router } from 'express';
import { sendReceiptEmail } from '../utils/email';

const router = Router();

router.post('/', async (req, res) => {
    try {
        const {
            donorEmail,
            donorName,
            amount,
            date,
            receiptNumber,
            transactionId,
            isAnonymous,
            currency, // <-- הוסף את זה פה
        } = req.body;

        if (!donorEmail) {
            return res.status(400).json({ success: false, message: 'donorEmail is required' });
        }

        // וידוא פשוט שהמטבע הוא אחד מהמקובלים (אופציונלי אבל מומלץ)
        const allowedCurrencies = ['ILS', 'USD', 'EUR'];
        if (!allowedCurrencies.includes(currency)) {
            return res.status(400).json({ success: false, message: 'Invalid currency' });
        }

        await sendReceiptEmail(donorEmail, {
            donorName,
            amount: parseFloat(amount),
            date,
            receiptNumber,
            transactionId,
            isAnonymous,
            currency, // <-- להעביר הלאה
        }, true);

        res.json({ success: true });
    } catch (error) {
        console.error('Error sending receipt email:', error);
        const message = error instanceof Error ? error.message : 'Unknown error';
        res.status(500).json({ success: false, error: message });
    }
});


export default router;
