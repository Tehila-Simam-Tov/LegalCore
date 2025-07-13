// import PDFDocument from 'pdfkit';
const PDFDocument = require('pdfkit');

import { PassThrough } from 'stream';

export interface ReceiptDetails {
    donorName: string;
    amount: number;
    date: string;
    receiptNumber: string;
    transactionId: string;
    isAnonymous: boolean;
}

export function generateReceiptHTML(details: ReceiptDetails) {
    return `
    <html>
      <body style="font-family: Arial, sans-serif;">
        <h1 style="text-align:center; color:#2c3e50;">Your Organization Name</h1>
        <h2 style="text-align:center;">Donation Receipt</h2>
        <hr/>
        <p><b>Receipt #:</b> ${details.receiptNumber}</p>
        <p><b>Date:</b> ${details.date}</p>
        <p><b>Donor:</b> ${details.isAnonymous ? 'Anonymous Donor' : details.donorName}</p>
        <p><b>Amount:</b> ₪${details.amount}</p>
        <p><b>Transaction ID:</b> ${details.transactionId}</p>
        <hr/>
        <p style="text-align:center;">This receipt is valid for tax purposes.</p>
        <p style="text-align:center; color:#888;">Thank you for your support!</p>
      </body>
    </html>
  `;
}

export function generateReceiptPDF(details: ReceiptDetails): Promise<Buffer> {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ margin: 50 });
        const stream = new PassThrough();
        const chunks: Buffer[] = [];

        doc.pipe(stream);

        // Organization Name
        doc
            .fontSize(20)
            .font('Helvetica-Bold')
            .fillColor('#2c3e50')
            .text('Your Organization Name', { align: 'center' })
            .moveDown(0.5);

        // Title
        doc
            .fontSize(18)
            .font('Helvetica-Bold')
            .fillColor('black')
            .text('Donation Receipt', { align: 'center' })
            .moveDown(1);

        // Divider
        doc
            .moveTo(50, doc.y)
            .lineTo(545, doc.y)
            .strokeColor('#cccccc')
            .lineWidth(1)
            .stroke()
            .moveDown(1);

        // Receipt details
        doc.text('Receipt #: ', { continued: true }).font('Helvetica-Bold').text(details.receiptNumber);
        doc.font('Helvetica').text('Date: ', { continued: true }).font('Helvetica-Bold').text(details.date);
        doc.font('Helvetica').text('Donor: ', { continued: true }).font('Helvetica-Bold').text(
            details.isAnonymous ? 'Anonymous Donor' : details.donorName
        );
        doc.font('Helvetica').text('Amount: ', { continued: true }).font('Helvetica-Bold').text(`₪${details.amount}`);
        doc.font('Helvetica').text('Transaction ID: ', { continued: true }).font('Helvetica-Bold').text(details.transactionId);

        doc.moveDown(2);

        // Divider
        doc
            .moveTo(50, doc.y)
            .lineTo(545, doc.y)
            .strokeColor('#cccccc')
            .lineWidth(1)
            .stroke()
            .moveDown(1.5);

        // Footer
        doc
            .fontSize(12)
            .font('Helvetica-Oblique')
            .fillColor('#333333')
            .text('This receipt is valid for tax purposes.', { align: 'center' })
            .moveDown(0.5)
            .font('Helvetica')
            .fillColor('#888888')
            .text('Thank you for your support!', { align: 'center' });

        doc.end();

        stream.on('data', (chunk) => chunks.push(chunk));
        stream.on('end', () => resolve(Buffer.concat(chunks)));
        stream.on('error', reject);
    });
}