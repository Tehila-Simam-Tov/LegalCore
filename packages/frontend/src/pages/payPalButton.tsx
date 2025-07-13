import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

export default function PayPalTestPage() {
  return (
    <PayPalScriptProvider options={{ clientId: 'sb', currency: 'USD' }}>
      <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
        <h2>PayPal Payment Test</h2>
        <PayPalButtons
          style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'paypal' }}
          createOrder={() => {
            return fetch('http://localhost:3001/api/donations/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ amount: '2.00', currency: 'USD' }),
            })
              .then((res) => res.json())
              .then((data) => data.id);
          }}
          onApprove={(data) => {
            return fetch('http://localhost:3001/api/donations/one-time', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ orderId: data.orderID }),
            })
              .then((res) => res.json())
              .then((details) => {
                alert('Payment successful!');
                console.log('Payment details:', details);
              });
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
}