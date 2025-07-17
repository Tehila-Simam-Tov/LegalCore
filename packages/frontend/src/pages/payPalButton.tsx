
// import { useState } from 'react';

// import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
// import React, { useEffect, useRef } from 'react';

// // Import the specific enums from the shared models file with their exact casing
// // Note: We are NOT importing AddDonation from here directly, as its definition in d.ts might be too restrictive
// // for the full set of fields we need to send. We will define a comprehensive AddDonation locally.
// import { typeDonation,statusDonation } from '@base-project/shared/dist/models/donations';
// // Adjust the import path for 'shared' based on your project structure.

// // Define a local interface for AddDonation that includes all fields needed for the backend,
// // using the imported numeric enums for 'type' and 'status'.
// export interface AddDonation {
//     donor_email?: string | null;
//     donor_name?: string | null;
//     amount: number;
//     currency: string;
//     type: typeDonation; // Use the imported numeric enum (e.g., typeDonation["one-time"])
//     metadata?: string | null; // Corresponds to 'message' from frontend
//     is_anonymous: boolean;
//     created_at?: string; // ISO string, backend might set this
//     status?: statusDonation | null; // Use the imported numeric enum (e.g., statusDonation.success)
//     times?: number | null; // For recurring, backend might manage; for one-time, could be 1 or null
//     payment_provider_id?: string | null; // PayPal Order ID, optional, allow null
//     day_in_month?: number | null; // For recurring donations, optional, allow null
//     phone?: string | null; // Added phone, optional, allow null
//     timeZone?: string | null; // Added timeZone, optional, allow null
// }

// // Corrected DonationDataType to match what's passed from DonationPage
// // This type is for props received by PayPalTestPage
// type DonationDataType = {
//   amount: string; // Amount is passed as string from input
//   currency: string;
//   type: typeDonation; // Now explicitly typeDonation (numeric enum)
//   isAnonymous: boolean;
//   donorName?: string; // string | undefined
//   donorEmail?: string;
//   phone?: string;
//   message?: string;
//   billingDay?: number | ''; // number | '' | undefined
//   timeZone?: string | null; // Allows string or null
// };

// type PayPalTestPageProps = {
//   amount: string; // This is the raw string amount from the parent
//   currency: string;
//   onSuccess: () => void;
//   // New prop: a function to trigger validation in the parent component
//   validateParentForm: () => Promise<boolean>;
//   donationData: DonationDataType; // Prop to receive all donation data
// };

// export default function PayPalTestPage({ amount, currency, onSuccess, validateParentForm, donationData }: PayPalTestPageProps) {
//   const paypalActionsRef = useRef<any>(null); // Ref to store PayPal actions

//   // Effect to manage PayPal button state based on parent form validity
//   useEffect(() => {
//     const checkInitialValidity = async () => {
//       console.log("PayPalTestPage useEffect: Checking initial validity...");
//       const isValid = await validateParentForm();
//       console.log("PayPalTestPage useEffect: Parent form is valid?", isValid);
//       if (paypalActionsRef.current) {
//         if (isValid) {
//           paypalActionsRef.current.enable();
//           console.log("PayPal button enabled.");
//         } else {
//           paypalActionsRef.current.disable();
//           console.log("PayPal button disabled.");
//         }
//       }
//     };
//     checkInitialValidity();
//     // Re-run this effect if the validation logic or data changes
//   }, [validateParentForm, amount, currency]); // Added dependencies to re-run effect

//   const createOrder = () => {
//     const numericAmount = parseFloat(amount);
//     if (isNaN(numericAmount) || numericAmount <= 0) {
//       console.error("Attempted to create PayPal order with invalid amount:", amount);
//       throw new Error("Invalid amount for PayPal order. Must be a positive number.");
//     }

//     return fetch('http://localhost:3001/api/donations/create-order', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ amount, currency }),
//     })
//       .then((res) => {
//         if (!res.ok) {
//           console.error("Backend error creating order:", res.status, res.statusText);
//           throw new Error('Failed to create PayPal order on server.');
//         }
//         return res.json();
//       })
//       .then((data) => data.id)
//       .catch((err) => {
//         console.error('Error creating order:', err);
//         alert('שגיאה ביצירת ההזמנה עם פייפאל. אנא וודא שכל השדות מלאים ותקינים ונסה שוב.');
//         throw err; // Re-throw to propagate to onError
//       });
//   };

//   const onApprove = async (data: any) => {
//     try {
//       // 1. Verify payment with your backend and send all donation data
//       // Construct the AddDonation object to send to the backend
//       const donationToSend: AddDonation = {
//         amount: parseFloat(donationData.amount), // Convert string amount to number
//         currency: donationData.currency,
//         type: donationData.type, // Use the numeric typeDonation enum value directly
//         is_anonymous: donationData.isAnonymous,
//         donor_name: donationData.donorName || null, // Map and handle null
//         donor_email: donationData.donorEmail || null, // Map and handle null
//         phone: donationData.phone || null, // Map and handle null
//         metadata: donationData.message || null, // 'message' maps to 'metadata', handle null
//         payment_provider_id: data.orderID, // PayPal Order ID
//         created_at: new Date().toISOString(), // Current timestamp
//         status: statusDonation.success, // Set status as 'success' using the numeric statusDonation enum
//         times: donationData.type === typeDonation["one-time"] ? 1 : null, // Use numeric typeDonation enum
//         day_in_month: donationData.billingDay === '' ? null : donationData.billingDay || null, // Handle '' and undefined to null
//         timeZone: donationData.timeZone || null, // Map and handle null
//       };
      
//       // Send the full donation object to your backend for verification and saving
//       const response = await fetch('http://localhost:3001/api/donations/one-time', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(donationToSend), // Send the full AddDonation object
//       });

//       if (!response.ok) {
//         console.error("Backend error during payment approval and data save:", response.status, response.statusText);
//         throw new Error('Failed to verify payment or save donation data on server.');
//       }
//       const backendResponse = await response.json();
//       console.log('Backend response after payment and save:', backendResponse);

//       alert('תשלום הצליח והתרומה נשמרה!');
//       onSuccess(); // Navigate to home page
      
//     } catch (err) {
//       console.error('שגיאה באישור התשלום או בשמירת הנתונים בשרת:', err);
//       alert('שגיאה באישור התשלום או בשמירת הנתונים. אנא נסה שוב.');
//     }
//   };

//   const onError = (err: any) => {
//     console.error('PayPal Buttons error:', err);
//     alert('אירעה שגיאה בתהליך התשלום עם פייפאל. אנא נסה שוב מאוחר יותר.');
//   };

//   // Crucial: The onClick handler for the PayPal button
//   const onClick = async (data: any, actions: any) => {
//     console.log("PayPal button clicked. Validating parent form...");
//     const isValid = await validateParentForm();

//     if (!isValid) {
//       console.log("Form is invalid, rejecting PayPal flow.");
//       alert("אנא השלם את כל השדות הנדרשים כראוי לפני שתמשיך לפייפאל.");
//       return actions.reject(); // This prevents the PayPal popup
//     }

//     console.log("Form is valid, proceeding with PayPal flow.");
//     return actions.resolve();
//   };


//   return (
//     <PayPalScriptProvider options={{ clientId: 'sb', currency }}>
//       <div
//         style={{
//           maxWidth: 400,
//           margin: '20px auto',
//           padding: 24,
//           border: '1px solid transparent',
//           borderRadius: 12,
//           backgroundColor: 'transparent',
//         }}
//       >
//         <PayPalButtons
//           style={{
//             layout: 'horizontal',
//             color: 'silver',
//             shape: 'pill',
//             label: 'paypal',
//             height: 45,
//             tagline: false,
//           }}
//           fundingSource="paypal"
//           createOrder={createOrder}
//           onApprove={onApprove}
//           onError={onError}
//           onInit={(data, actions) => {
//             paypalActionsRef.current = actions;
//             // Initial state: if form isn't valid, disable button
//             // This will be overridden by the useEffect above which calls validateParentForm
//             // and the onClick handler.
//             actions.disable(); // Initially disable, let useEffect/onClick handle enabling
// export default function PayPalTestPage() {
//   const [donorEmail, setDonorEmail] = useState('');
//   const [donorName, setDonorName] = useState('');
//   const [amount, setAmount] = useState('2.00');
//   const [isAnonymous, setIsAnonymous] = useState(false);

//   return (
//     <PayPalScriptProvider options={{ clientId: 'sb', currency: 'USD' }}>
//       <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
//         <h2>PayPal Donation</h2>

//         {/* טופס תרומה */}
//         <input
//           placeholder="Email"
//           type="email"
//           value={donorEmail}
//           onChange={(e) => setDonorEmail(e.target.value)}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <input
//           placeholder="Full Name"
//           value={donorName}
//           onChange={(e) => setDonorName(e.target.value)}
//           disabled={isAnonymous}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <input
//           placeholder="Amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <label>
//           <input
//             type="checkbox"
//             checked={isAnonymous}
//             onChange={(e) => setIsAnonymous(e.target.checked)}
//           />{' '}
//           Donate Anonymously
//         </label>

//         <br /><br />

//         {/* כפתור PayPal */}
//         <PayPalButtons
//           style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'paypal' }}
//           createOrder={() => {
//             return fetch('http://localhost:3001/api/donations/create-order', {
//               method: 'POST',
//               headers: { 'Content-Type': 'application/json' },
//               body: JSON.stringify({ amount, currency: 'USD' }),
//             })
//               .then((res) => res.json())
//               .then((data) => data.id);
//           }}
//           onApprove={async (data) => {
//             try {
//               const res = await fetch('http://localhost:3001/api/donations/one-time', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ orderId: data.orderID }),
//               });

//               const details = await res.json();

//               if (!res.ok) {
//                 throw new Error(details?.error || 'Failed to capture PayPal order');
//               }

//               const transactionId = details?.capture?.id || 'N/A';

//               const receiptRes = await fetch('http://localhost:3001/api/donations/receipt', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({
//                   donorEmail,
//                   donorName,
//                   amount,
//                   date: new Date().toISOString(),
//                   receiptNumber: Math.floor(Math.random() * 1000000).toString(),
//                   transactionId,
//                   isAnonymous,
//                 }),
//               });

//               const receipt = await receiptRes.json();

//               if (receipt.success) {
//                 alert('🎉 תשלום וקבלה נשלחו!');
//               } else {
//                 alert('⚠️ התשלום הצליח אבל הקבלה לא נשלחה');
//                 console.error(receipt);
//               }

//             } catch (err) {
//               console.error('❌ תקלה בתשלום או בשליחת הקבלה:', err);
//               alert('❌ התשלום נכשל או לא ניתן ללכוד אותו');
//             }

//           }}
//           onClick={onClick} // This is the key!
//         />
//       </div>
//     </PayPalScriptProvider>
//   );
// }

export{}




//קוד סופי של ש'הם 17.7.25/ 02:32
// import { useState } from 'react';
// import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

// export default function PayPalTestPage() {
//   const [donorEmail, setDonorEmail] = useState('');
//   const [donorName, setDonorName] = useState('');
//   const [amount, setAmount] = useState('2.00');
//   const [isAnonymous, setIsAnonymous] = useState(false);

//   return (
//     <PayPalScriptProvider options={{ clientId: 'sb', currency: 'USD' }}>
//       <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 8 }}>
//         <h2>PayPal Donation</h2>

//         {/* טופס תרומה */}
//         <input
//           placeholder="Email"
//           type="email"
//           value={donorEmail}
//           onChange={(e) => setDonorEmail(e.target.value)}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <input
//           placeholder="Full Name"
//           value={donorName}
//           onChange={(e) => setDonorName(e.target.value)}
//           disabled={isAnonymous}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <input
//           placeholder="Amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           style={{ width: '100%', marginBottom: 10 }}
//         />
//         <label>
//           <input
//             type="checkbox"
//             checked={isAnonymous}
//             onChange={(e) => setIsAnonymous(e.target.checked)}
//           />{' '}
//           Donate Anonymously
//         </label>

//         <br /><br />

//         {/* כפתור PayPal */}
//         <PayPalButtons
//           style={{ layout: 'vertical', color: 'blue', shape: 'rect', label: 'paypal' }}
//           createOrder={() => {
//             return fetch('http://localhost:3001/api/donations/create-order', {
//               method: 'POST',
//               headers: { 'Content-Type': 'application/json' },
//               body: JSON.stringify({ amount, currency: 'USD' }),
//             })
//               .then((res) => res.json())
//               .then((data) => data.id);
//           }}
//           onApprove={async (data) => {
//             try {
//               const res = await fetch('http://localhost:3001/api/donations/one-time', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ orderId: data.orderID }),
//               });

//               const details = await res.json();

//               if (!res.ok) {
//                 throw new Error(details?.error || 'Failed to capture PayPal order');
//               }

//               const transactionId = details?.capture?.id || 'N/A';

//               const receiptRes = await fetch('http://localhost:3001/api/donations/receipt', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({
//                   donorEmail,
//                   donorName,
//                   amount,
//                   date: new Date().toISOString(),
//                   receiptNumber: Math.floor(Math.random() * 1000000).toString(),
//                   transactionId,
//                   isAnonymous,
//                   currency: 'USD', // הוסף את זה
//                   timeZone: 'Asia/Jerusalem' // הוסף גם את זה או תחשב לפי המיקום של המשתמש
//                 }),
//               });

//               const receipt = await receiptRes.json();

//               if (receipt.success) {
//                 alert('🎉 Payment and receipt sent successfully!');
//               } else {
//                 alert('⚠️ Payment succeeded but the receipt was not sent');
//                 console.error(receipt);
//               }

//             } catch (err) {
//               console.error('❌ Error during payment or sending receipt:', err);
//               alert('❌ Payment failed or could not be captured');
//             }
//           }}

//         />
//       </div>
//     </PayPalScriptProvider>
//   );
// }
