import { useState } from 'react';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

export default function PayPalTestPage() {
  const [donorEmail, setDonorEmail] = useState('');
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('2.00');
  const [isAnonymous, setIsAnonymous] = useState(false);

  return (
    <PayPalScriptProvider options={{ clientId: 'sb', currency: 'USD' }}>
      <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
        <h2>PayPal Donation</h2>

        {/* טופס תרומה */}
        <input
          placeholder="Email"
          type="email"
          value={donorEmail}
          onChange={(e) => setDonorEmail(e.target.value)}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <input
          placeholder="Full Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          disabled={isAnonymous}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: '100%', marginBottom: 10 }}
        />
        <label>
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
          />{' '}
          Donate Anonymously
        </label>

        <br /><br />

        {/* כפתור PayPal */}
        <PayPalButtons
          style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'paypal' }}
          createOrder={() => {
            return fetch('http://localhost:3001/api/donations/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ amount, currency: 'USD' }),
            })
              .then((res) => res.json())
              .then((data) => data.id);
          }}
          onApprove={async (data) => {
            try {
              const res = await fetch('http://localhost:3001/api/donations/one-time', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId: data.orderID }),
              });

              const details = await res.json();

              if (!res.ok) {
                throw new Error(details?.error || 'Failed to capture PayPal order');
              }

              const transactionId = details?.capture?.id || 'N/A';

              const receiptRes = await fetch('http://localhost:3001/api/donations/receipt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  donorEmail,
                  donorName,
                  amount,
                  date: new Date().toISOString(),
                  receiptNumber: Math.floor(Math.random() * 1000000).toString(),
                  transactionId,
                  isAnonymous,
                  currency: 'USD', // הוסף את זה
                  timeZone: 'Asia/Jerusalem' // הוסף גם את זה או תחשב לפי המיקום של המשתמש
                }),
              });

              const receipt = await receiptRes.json();

              if (receipt.success) {
                alert('🎉 Payment and receipt sent successfully!');
              } else {
                alert('⚠️ Payment succeeded but the receipt was not sent');
                console.error(receipt);
              }

            } catch (err) {
              console.error('❌ Error during payment or sending receipt:', err);
              alert('❌ Payment failed or could not be captured');
            }
          }}

        />
      </div>
    </PayPalScriptProvider>
  );
}
