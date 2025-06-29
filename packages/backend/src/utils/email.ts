
import nodemailer from 'nodemailer';

export async function sendResetEmail(to: string, code: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try { // <--- התחלת בלוק try
    await transporter.sendMail({
      from: `"JustLawIsrael" <${process.env.EMAIL_USER}>`, // נשאר "JustLawIsrael" כי זו זהות השולח
      to,
      subject: 'Password Reset Code', // שונה לאנגלית
      text: `Hello! Your password reset verification code is: ${code}. It is valid for 10 minutes.`, // שונה לאנגלית
    });
    console.log('Email sent successfully to:', to); // הודעת הצלחה
  } catch (error) { // <--- התחלת בלוק catch
    console.error('Failed to send email. Error details:', error); // הדפסת השגיאה המלאה
    throw error; // זרוק את השגיאה מחדש
  }
}