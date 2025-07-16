import { Request, Response } from 'express';
import { sendEmail } from '../services/emailService';

export const sendReportEmail = (req: Request, res: Response) => {
  const to = process.env.EMAIL;
  const { category, text } = req.body;

  if (!category || !text) {
    return res.status(400).send({ error: 'Missing category or text' });
  }

  const subject = `Report on content type: ${category}`;
  const body = text;

  res.status(202).send({ message: 'Report received. Email is being sent.' });

  sendEmail(to!, subject, body).catch(error =>
    console.error('Failed to send email in background:', error)
  );
};
