
// import { useState, useRef, useEffect, useCallback } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import { Button } from "../components/UI/Button/button";
// import { Input } from "../components/UI/Input/input";
// import { Label } from "../components/UI/label";
// import { ArrowLeft } from "lucide-react";
// // import PayPalTestPage from "./payPalButton";

// // Import the specific enum from the shared models file with its exact casing
// // This assumes the shared models define typeDonation as a numeric enum (0, 1)
// import { typeDonation } from "@base-project/shared/dist/models/donations";
// // Adjust the import path for 'shared' based on your project structure.

// const DonationPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [customAmount, setCustomAmount] = useState(() => {
//     const state = location.state as { amount?: string } | undefined;
//     return state?.amount || "";
//   });
//   const [currency, setCurrency] = useState("USD");
//   // Corrected: Explicitly set type to typeDonation (numeric enum)
//   const [donationType, setDonationType] = useState<typeDonation>(typeDonation["one-time"]); 
//   const [billingDay, setBillingDay] = useState<number | ''>('');
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [message, setMessage] = useState("");
//   const [isAnonymous, setIsAnonymous] = useState(true);
//   const [timeZone, setTimeZone] = useState<string | null>(null); // Added timeZone state

//   // Error states for display
//   const [emailError, setEmailError] = useState("");
//   const [nameError, setNameError] = useState("");
//   const [amountError, setAmountError] = useState("");
//   const [billingDayError, setBillingDayError] = useState("");

//   // Refs for scrolling to errors
//   const amountRef = useRef<HTMLInputElement | null>(null);
//   const nameRef = useRef<HTMLInputElement | null>(null);
//   const emailRef = useRef<HTMLInputElement | null>(null);
//   const billingDayRef = useRef<HTMLInputElement | null>(null);

//   // State to control when PayPal buttons are actually rendered
//   const [showPayPalButtons, setShowPayPalButtons] = useState(false);

//   // Scroll to top on component mount and determine timeZone
//   useEffect(() => {
//     window.scrollTo(0, 0);
//     try {
//       setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
//     } catch (error) {
//       console.error("Failed to determine time zone:", error);
//       setTimeZone(null);
//     }
//   }, []);

//   // Validation functions
//   const validateEmail = useCallback(async (emailValue: string): Promise<string> => {
//     if (!emailValue.trim()) return "Required field";
//     const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     if (!regex.test(emailValue)) {
//       return "Invalid email address format (e.g., user@example.com)";
//     }
//     try {
//       // Assuming this API call is correct and returns 404 if email not found, or 200 if found
//       await axios.get(`http://localhost:3000/api/donations/getDonorByEmail/${emailValue}`);
//       return ""; // Email is valid and exists (or doesn't need to exist for new donor)
//     } catch (err: any) {
//       if (err.response?.status === 404) {
//         return ""; // Email not found, which is fine for a new donor
//       }
//       console.error("Email validation API error:", err);
//       return "Error validating email with server."; // THIS IS THE MESSAGE YOU ARE SEEING
//     }
//   }, []);

//   const validateName = useCallback((nameValue: string): string => {
//     if (!nameValue.trim()) return "Required field";
//     const regex = /^[a-zA-Z\s-]+$/;
//     if (!regex.test(nameValue)) return "Name can only contain English letters, spaces, and hyphens.";
//     return "";
//   }, []);

//   // Centralized validation logic that *updates errors* and *returns validity*
//   const validateFormAndGetValidity = useCallback(async (): Promise<boolean> => {
//     console.log("--- DonationPage: Starting validateFormAndGetValidity ---");
//     let currentAmountErr = "";
//     const amountNum = parseFloat(customAmount);
//     if (isNaN(amountNum) || amountNum <= 0) {
//       currentAmountErr = "Please enter a valid amount";
//     }
//     setAmountError(currentAmountErr);
//     console.log("DonationPage: Amount Error:", currentAmountErr);

//     let currentNameErr = "";
//     let currentEmailErr = "";
//     let currentBillingDayErr = "";

//     if (!isAnonymous) {
//       currentNameErr = validateName(fullName);
//       setNameError(currentNameErr);
//       console.log("DonationPage: Name Error:", currentNameErr);

//       currentEmailErr = email.trim() === "" ? "Required field" : await validateEmail(email);
//       setEmailError(currentEmailErr);
//       console.log("DonationPage: Email Error:", currentEmailErr);

//       if (donationType === typeDonation.recurring) { // Use numeric enum
//         if (!billingDay || billingDay < 1 || billingDay > 28) {
//           currentBillingDayErr = "Please select a valid day (1-28)";
//         }
//       }
//       setBillingDayError(currentBillingDayErr);
//       console.log("DonationPage: Billing Day Error:", currentBillingDayErr);
//     } else {
//       // Clear errors if switching to anonymous or if in anonymous mode
//       setNameError("");
//       setEmailError("");
//       setBillingDayError("");
//       console.log("DonationPage: Anonymous mode: Cleared name, email, billing day errors.");
//     }

//     // Determine overall validity based on the *newly set* errors
//     const formIsValid = !currentAmountErr &&
//                         (isAnonymous || (!currentNameErr && !currentEmailErr &&
//                           (donationType === typeDonation["one-time"] || (donationType === typeDonation.recurring && !currentBillingDayErr)))); // Use numeric enum

//     console.log("DonationPage: Calculated formIsValid:", formIsValid);
//     console.log("--- DonationPage: Finished validateFormAndGetValidity ---");
//     return formIsValid;
//   }, [
//     customAmount, isAnonymous, fullName, email, donationType, billingDay,
//     validateEmail, validateName,
//     setAmountError, setNameError, setEmailError, setBillingDayError
//   ]);

//   // Effect to re-validate form errors when relevant states change (but NOT to hide PayPal buttons)
//   useEffect(() => {
//     validateFormAndGetValidity(); // This updates the error messages displayed to the user
//   }, [isAnonymous, donationType, customAmount, fullName, email, billingDay, validateFormAndGetValidity]);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log("--- DonationPage: handleSubmit triggered ---");

//     const isValid = await validateFormAndGetValidity(); // Run validation and get the result
//     console.log("DonationPage: handleSubmit: isValid from validation:", isValid);

//     if (!isValid) {
//       // If validation fails, scroll to the first error and ensure PayPal buttons are hidden
//       let firstInvalidRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null> | null = null;
//       // Re-check errors based on current state to find the first one for scrolling
//       const currentAmountErr = parseFloat(customAmount) <= 0 ? "Please enter a valid amount" : "";
//       const currentNameErr = isAnonymous ? "" : validateName(fullName);
//       const currentEmailErr = isAnonymous ? "" : await validateEmail(email);
//       const currentBillingDayErr = (!isAnonymous && donationType === typeDonation.recurring && (!billingDay || billingDay < 1 || billingDay > 28)) ? "Please select a valid day (1-28)" : "";

//       if (currentAmountErr && amountRef.current) { firstInvalidRef = amountRef; }
//       else if (!isAnonymous && currentNameErr && nameRef.current) { firstInvalidRef = nameRef; }
//       else if (!isAnonymous && currentEmailErr && emailRef.current) { firstInvalidRef = emailRef; }
//       else if (!isAnonymous && donationType === typeDonation.recurring && currentBillingDayErr && billingDayRef.current) { firstInvalidRef = billingDayRef; }

//       if (firstInvalidRef && firstInvalidRef.current) {
//         firstInvalidRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
//         firstInvalidRef.current.focus();
//       }
//       console.log("DonationPage: handleSubmit: Form is NOT valid. Hiding PayPal buttons.");
//       setShowPayPalButtons(false); // Ensure buttons are hidden if validation fails
//       return; // Stop form submission
//     }

//     // If we reach here, the form is valid. Show the PayPal buttons.
//     console.log("DonationPage: handleSubmit: Form IS valid. Showing PayPal buttons.");
//     setShowPayPalButtons(true); // This is the key: only show PayPal buttons if the form is valid
//   };

//   // Handlers for input changes and blur events (clear errors on change, re-validate on blur)
//   const handleChangeCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setCustomAmount(e.target.value);
//     setAmountError(''); // Clear error on change for immediate feedback
//   };
//   const handleAmountBlur = () => {
//     const amountNum = parseFloat(customAmount);
//     if (isNaN(amountNum) || amountNum <= 0) {
//       setAmountError("Please enter a valid amount");
//     } else {
//       setAmountError('');
//     }
//   };

//   const handleChangeFullName = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFullName(e.target.value);
//     setNameError('');
//   };
//   const handleNameBlur = () => {
//     setNameError(validateName(fullName));
//   };

//   const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setEmail(e.target.value);
//     setEmailError('');
//   };
//   const handleEmailBlur = async () => {
//     setEmailError(await validateEmail(email));
//   };

//   const handleChangeBillingDay = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = parseInt(e.target.value);
//     setBillingDay(value >= 1 && value <= 28 ? value : '');
//     setBillingDayError('');
//   };
//   const handleBillingDayBlur = () => {
//     if (donationType === typeDonation.recurring && (!billingDay || billingDay < 1 || billingDay > 28)) { // Use numeric enum
//       setBillingDayError("Please select a valid day (1-28)");
//     } else {
//       setBillingDayError('');
//     }
//   };

//   const handleChangeIsAnonymous = (value: boolean) => {
//     setIsAnonymous(value);
//     if (value) {
//       // Clear personal data and reset donation type when going anonymous
//       setFullName("");
//       setEmail("");
//       setPhone("");
//       setMessage("");
//       setDonationType(typeDonation["one-time"]); // Use numeric enum
//       setBillingDay('');
//       setNameError("");
//       setEmailError("");
//       setBillingDayError("");
//     }
//   };

//   return (
//     <div className="donation-page min-h-screen bg-white text-black flex flex-col items-center p-6">
//       {/* Styling for focus and hover */}
//       <style>{`
//         .donation-page input:focus,
//         .donation-page textarea:focus,
//         .donation-page select:focus,
//         .donation-page button:focus {
//           outline: none !important;
//           box-shadow: 0 0 0 2px #60a5fa !important;
//           border-color: #60a5fa !important;
//         }
//         .donation-page button:hover {
//           background-color: white !important;
//           color: black !important;
//           border-color: #3b82f6 !important;
//         }

//         /* New styles for active/inactive buttons */
//         .btn-toggle-active {
//           background-color: #bfdbfe !important; /* Tailwind blue-200 */
//           color: black !important;
//           border: 1px solid #93c5fd !important; /* Tailwind blue-300 */
//           box-shadow: 0 0 0 2px #60a5fa !important; /* Tailwind blue-400 for ring */
//         }
//         .btn-toggle-inactive {
//           background-color: white !important;
//           color: black !important;
//           border: 1px solid #d1d5db !important; /* Tailwind gray-300 */
//         }
//       `}</style>

//       <button onClick={() => navigate("/")} className="flex items-center text-gray-600 hover:text-gray-800 mb-6 self-start">
//         <ArrowLeft className="w-5 h-5 mr-2" /> Back
//       </button>

//       <form onSubmit={handleSubmit} className={`w-full rounded-lg shadow-lg bg-white transition-all duration-500 ease-in-out ${isAnonymous ? "max-w-md mx-auto p-8" : "max-w-6xl mx-auto p-12"}`}>
//         <div className={`flex flex-col ${isAnonymous ? "" : "md:flex-row md:items-start md:gap-8"}`}>
//           <div className={`flex flex-col items-start mb-6 ${isAnonymous ? "w-full" : "w-1/2"}`}>
//             <img src="/logoJLM.png" alt="Logo" className="w-20 mb-2" />
//             <p className="text-sm black mb-6">Made in Jerusalem R.A.</p>

//             <h1 className="text-2xl font-bold mb-4">
//               Fund the Future of Justice 🖤Your<br />
//               support helps us accelerate justice<br />
//               technology solutions worldwide.
//             </h1>

//             <div className="space-y-6 w-full">
//               {/* Donation Amount */}
//               <div>
//                 <Label>Amount *</Label>
//                 <div className={`flex items-center border rounded-lg shadow-sm ${amountError ? "border-red-700" : "border-gray-300"}`}>
//                   <input
//                     type="text"
//                     value={customAmount}
//                     onBlur={handleAmountBlur}
//                     onChange={handleChangeCustomAmount}
//                     placeholder="e.g. 75.00"
//                     className="flex-grow p-3 rounded-l-lg outline-none bg-white text-black"
//                     ref={amountRef}
//                   />
//                   <select
//                     value={currency}
//                     onChange={(e) => setCurrency(e.target.value)}
//                     className="p-3 bg-gray-50 border-l border-gray-300 rounded-r-lg outline-none text-black"
//                   >
//                     <option value="USD">USD</option>
//                     <option value="EUR">EUR</option>
//                     <option value="ILS">ILS</option>
//                   </select>
//                 </div>
//                 {amountError && (
//                   <p className="text-red-700 font-semibold text-sm mt-1">
//                     {amountError}
//                   </p>
//                 )}
//               </div>

//               {/* Donation Type buttons - Displayed only if not anonymous */}
//               {!isAnonymous && (
//                 <div>
//                   <Label>Donation Type</Label>
//                   <div className="flex gap-4 mt-2">
//                     <Button
//                       type="button"
//                       onClick={() => { setDonationType(typeDonation["one-time"]); setBillingDay(''); setBillingDayError(''); }} // Use numeric enum
//                       className={`
//                         ${donationType === typeDonation["one-time"] ? "btn-toggle-active" : "btn-toggle-inactive"}
//                       `}
//                     >
//                       One-time
//                     </Button>
//                     <Button
//                       type="button"
//                       onClick={() => setDonationType(typeDonation.recurring)} // Use numeric enum
//                       className={`
//                         ${donationType === typeDonation.recurring ? "btn-toggle-active" : "btn-toggle-inactive"}
//                       `}
//                     >
//                       Monthly
//                     </Button>
//                   </div>
//                 </div>
//               )}

//               {/* Monthly Billing Day field - Displayed only if not anonymous and donation type is recurring */}
//               {!isAnonymous && donationType === typeDonation.recurring && ( // Use numeric enum
//                 <div>
//                   <Label>Monthly Billing Day (1-28)</Label>
//                   <Input
//                     type="number"
//                     value={billingDay}
//                     onBlur={handleBillingDayBlur}
//                     onChange={handleChangeBillingDay}
//                     placeholder="e.g. 15"
//                     min="1"
//                     max="28"
//                     className={`bg-white text-black border p-3 w-full ${billingDayError ? "border-red-700" : "border-gray-300"}`}
//                     ref={billingDayRef}
//                   />
//                   {billingDayError && (
//                     <p className="text-red-700 font-semibold text-sm mt-1">
//                       {billingDayError}
//                     </p>
//                   )}
//                 </div>
//               )}

//               {/* "Donate anonymously?" button group remains here */}
//               <div>
//                 <Label>Donate anonymously?</Label>
//                 <div className="flex gap-4 mt-2">
//                   <Button
//                     type="button"
//                     onClick={() => handleChangeIsAnonymous(true)}
//                     className={`
//                       ${isAnonymous ? "btn-toggle-active" : "btn-toggle-inactive"}
//                     `}
//                   >
//                     Yes
//                   </Button>
//                   <Button
//                     type="button"
//                     onClick={() => handleChangeIsAnonymous(false)}
//                     className={`
//                       ${!isAnonymous ? "btn-toggle-active" : "btn-toggle-inactive"}
//                     `}
//                   >
//                     No
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* This entire column is now conditionally rendered based on isAnonymous.
//               It will be hidden if isAnonymous is true. */}
//           {!isAnonymous && (
//             <div className="flex flex-col w-full md:w-1/2 space-y-6 p-6 bg-gray-50 rounded self-start">
//               <div>
//                 <Label>Full Name *</Label>
//                 <Input
//                   type="text"
//                   value={fullName}
//                   onBlur={handleNameBlur}
//                   onChange={handleChangeFullName}
//                   className={`bg-white text-black border p-3 w-full ${nameError ? "border-red-700" : "border-gray-300"}`}
//                   ref={nameRef}
//                 />
//                 {nameError && (
//                   <p className="text-red-700 font-semibold text-sm mt-1">
//                     {nameError}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <Label>Email *</Label>
//                 <Input
//                   type="email"
//                   value={email}
//                   onBlur={handleEmailBlur}
//                   onChange={handleChangeEmail}
//                   className={`bg-white text-black border p-3 w-full ${emailError ? "border-red-700" : "border-gray-300"}`}
//                   ref={emailRef}
//                 />
//                 {emailError && (
//                   <p className="text-red-700 font-semibold text-sm mt-1">
//                     {emailError}
//                   </p>
//                 )}
//                 </div>

//                 <div>
//                   <Label>Phone</Label>
//                   <Input
//                     type="text"
//                     value={phone}
//                     onChange={(e) => setPhone(e.target.value)}
//                     className="bg-white text-black border border-gray-300 p-3 w-full"
//                   />
//                 </div>

//                 <div>
//                   <Label>Message</Label>
//                   <textarea
//                     className="w-full p-3 rounded border border-gray-300 bg-white text-black"
//                     rows={4}
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                   />
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Payment button area */}
//           <div className="mt-8 max-w-xs w-full mx-auto">
//             {showPayPalButtons ? ( // Only render PayPalTestPage if showPayPalButtons is true
//               <PayPalTestPage
//                 amount={customAmount}
//                 currency={currency}
//                 onSuccess={() => navigate("/")}
//                 validateParentForm={validateFormAndGetValidity} // Pass the validation function
//                 donationData={{
//                   amount: customAmount,
//                   currency: currency,
//                   type: donationType, // Now correctly typed as typeDonation (numeric enum)
//                   isAnonymous: isAnonymous,
//                   donorName: isAnonymous ? undefined : fullName,
//                   donorEmail: isAnonymous ? undefined : email,
//                   phone: isAnonymous ? undefined : phone,
//                   message: message,
//                   billingDay: (donationType === typeDonation.recurring && !isAnonymous) ? billingDay : undefined, // Use numeric enum
//                   timeZone: timeZone, // Pass timeZone
//                 }}
//               />
//             ) : (
//               // This button triggers validation and then shows PayPal buttons
//               <Button
//                 type="submit" // This button will trigger handleSubmit
//                 className="w-64 bg-primary text-white rounded-full flex items-center justify-center gap-2 border border-primary"
//                 style={{ minHeight: "45px", maxWidth: "256px", margin: "0 auto" }}
//               >
//                 המשך לתשלום
//               </Button>
//             )}
//           </div>
//         </form>
//       </div>
//     );
//   };

// export default DonationPage;
export {}