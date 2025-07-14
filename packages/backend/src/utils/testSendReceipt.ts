import 'dotenv/config';
import { sendReceiptEmail } from './email';
//צריל לשנות קובץ זה ע"מ לקבל נתונים מהשרת !!!!!
const test = async () => {
  await sendReceiptEmail(
    //צריך לשנות את הכתובת
    '???@gmail.com', // שנה לכתובת שלך!
    {
      donorName: 'ישראל ישראלי',
      amount: 180,
      date: new Date().toLocaleDateString('he-IL'),
      receiptNumber: '123456',
      transactionId: 'ABCDEF123',
      isAnonymous: false,
    },
    true // שלח כ-PDF
  );
};

test().then(() => {
  console.log('Test finished');
  process.exit(0);
}).catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});