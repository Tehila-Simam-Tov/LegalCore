// // src/components/ForgotPassword.tsx
// import React, { useState } from 'react';
// import axios from 'axios';

// interface ForgotPasswordProps {
//   onCodeSent: (email: string) => void;
// }

// const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
//   const [email, setEmail] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });
      
//       setMessage(response.data.message || 'Verification code sent to your email.');
//       setError('');
//       onCodeSent(email); // Navigate to the next step

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to request password reset. Please try again.');
//       } else if (err.request) {
//         setError('Could not connect to the server. Please check your internet connection.');
//       } else {
//         setError('An unexpected error occurred.');
//       }
//       setMessage('');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     // Outer div for the form container
//     <div className="max-w-md w-full space-y-6 p-8 bg-background border border-border rounded-lg shadow-lg text-foreground">
//       <h2 className="text-3xl font-bold text-center">Forgot Password</h2>
//       <p className="mt-2 text-muted-foreground text-center">
//         Please enter your email address below to receive a verification code.
//       </p>
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div>
//           <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address:</label>
//           <input
//             type="email"
//             id="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="e.g., example@domain.com"
//             required
//             className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//           />
//         </div>
//         <button
//           type="submit"
//           disabled={isLoading}
//           className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors"
//         >
//           {isLoading ? 'Sending Request...' : 'Send Verification Code'}
//         </button>
//       </form>
//       {message && <p className="text-center text-green-600 mt-4">✅ {message}</p>}
//       {error && <p className="text-center text-red-600 mt-4">❌ {error}</p>}
//     </div>
//   );
// };

// export default ForgotPassword;










// עם הלוגו בתוך הטופס
// src/components/ForgotPassword.tsx
// src/components/ForgotPassword.tsx
// import React, { useState } from 'react';
// import axios from 'axios';

// interface ForgotPasswordProps {
//   onCodeSent: (email: string) => void;
// }

// const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
//   const [email, setEmail] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });

//       setMessage(response.data.message || 'Verification code sent to your email.');
//       setError('');
//       onCodeSent(email); // Navigate to the next step

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to request password reset. Please try again.');
//       } else if (err.request) {
//         setError('Could not connect to the server. Please check your internet connection.');
//       } else {
//         setError('An unexpected error occurred.');
//       }
//       setMessage('');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     // Outer container for centering the form on the page
//     <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16 pb-8 sm:pb-12">
//       {/* Form container itself - responsive adjustments */}
//       <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

//         {/* === START: LOGO AND TITLE SECTION (This is where it should be) === */}
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Forgot Password</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
//             Please enter your email address below to receive a verification code.
//           </p>
//         </div>
//         {/* === END: LOGO AND TITLE SECTION === */}

//         <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
//           <div>
//             <label htmlFor="email" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Email Address:</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="e.g., example@domain.com"
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
//           >
//             {isLoading ? 'Sending Request...' : 'Send Verification Code'}
//           </button>
//         </form>
//         {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
//         {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;










// עם רספונסיביות
// למסך מובייל
// import React, { useState } from 'react';
// import axios from 'axios';

// interface ForgotPasswordProps {
//   onCodeSent: (email: string) => void;
// }

// const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
//   const [email, setEmail] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });

//       setMessage(response.data.message || 'Verification code sent to your email.');
//       setError('');
//       onCodeSent(email); // Navigate to the next step

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to request password reset. Please try again.');
//       } else if (err.request) {
//         setError('Could not connect to the server. Please check your internet connection.');
//       } else {
//         setError('An unexpected error occurred.');
//       }
//       setMessage('');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     // Outer container for centering the form on the page
//     // KEY CHANGES HERE:
//     // 1. min-h-[auto] for mobile (height adapts to content), sm:min-h-screen for larger screens.
//     // 2. Removed default justify-center for mobile (aligns to top), added sm:justify-center for larger screens.
//     // 3. pt-0 pb-0 for mobile (NO top/bottom padding), sm:pt-8 sm:pb-8 for larger screens.
//     <div className="min-h-[auto] flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-0 pb-0 sm:pt-8 sm:pb-8 sm:min-h-screen sm:justify-center">
//       {/* Form container itself - responsive adjustments */}
//       <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

//         {/* === START: LOGO AND TITLE SECTION (This is where it should be) === */}
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Forgot Password</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
//             Please enter your email address below to receive a verification code.
//           </p>
//         </div>
//         {/* === END: LOGO AND TITLE SECTION === */}

//         <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
//           <div>
//             <label htmlFor="email" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Email Address:</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="e.g., example@domain.com"
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
//           >
//             {isLoading ? 'Sending Request...' : 'Send Verification Code'}
//           </button>
//         </form>
//         {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
//         {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;







// רספונסיביות 
// לפי הרווחים הרצויים

// import React, { useState } from 'react';
// import axios from 'axios';

// interface ForgotPasswordProps {
//   onCodeSent: (email: string) => void;
// }

// const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
//   const [email, setEmail] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });

//       setMessage(response.data.message || 'Verification code sent to your email.');
//       setError('');
//       onCodeSent(email); // Navigate to the next step

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to request password reset. Please try again.');
//       } else if (err.request) {
//         setError('Could not connect to the server. Please check your internet connection.');
//       } else {
//         setError('An unexpected error occurred.');
//       }
//       setMessage('');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     // Outer container: Controls positioning and spacing on the entire page.
//     // KEY CHANGE: Increased `pb` for mobile to `pb-16` for more bottom padding,
//     // to better separate from the footer.
//     <div className="min-h-[auto] flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-24 pb-52 sm:pt-0 sm:pb-16 sm:min-h-screen">
//       {/* Form container: Controls the form's specific size, padding, and styling. */}
//       <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl space-y-6 sm:space-y-8 p-0 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

//         {/* === START: LOGO AND TITLE SECTION === */}
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Forgot Password</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
//             Please enter your email address below to receive a verification code.
//           </p>
//         </div>
//         {/* === END: LOGO AND TITLE SECTION === */}

//         <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
//           <div>
//             <label htmlFor="email" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Email Address:</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="e.g., example@domain.com"
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
//           >
//             {isLoading ? 'Sending Request...' : 'Send Verification Code'}
//           </button>
//         </form>
//         {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
//         {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;








// קומפוננטה להזנת מייל לצורך שליחת קוד איפוס סיסמה


import React, { useState } from 'react';
import axios from 'axios';

interface ForgotPasswordProps {
  onCodeSent: (email: string) => void; // פונקציה לעדכון השלב הבא אחרי שליחת קוד
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
  const [email, setEmail] = useState<string>(''); // ערך שדה המייל
  const [message, setMessage] = useState<string>(''); // הודעת הצלחה
  const [error, setError] = useState<string>(''); // הודעת שגיאה
  const [isLoading, setIsLoading] = useState<boolean>(false); // מציין אם הבקשה נשלחת

  // שליחת בקשה לשרת לשלוח קוד איפוס
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });

      setMessage(response.data.message || 'Verification code sent to your email.');
      setError('');
      onCodeSent(email); // מעבר לשלב הבא (אימות קוד)
    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.error || 'Failed to request password reset. Please try again.');
      } else if (err.request) {
        setError('Could not connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred.');
      }
      setMessage('');
    } finally {
      setIsLoading(false); // סיום טעינה
    }
  };

  return (
    // קונטיינר ראשי עם רספונסיביות
    <div className="min-h-[auto] flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-24 pb-52 sm:pt-0 sm:pb-16 sm:min-h-screen">
      {/* קופסת הטופס עם עיצוב וגבול */}
      <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl space-y-6 sm:space-y-8 p-0 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

        {/* לוגו + כותרת */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
              <img
                src="/company_logo.png"
                alt="JustLaw Logo"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Forgot Password</h2>
          <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
            Please enter your email address below to receive a verification code.
          </p>
        </div>

        {/* טופס שליחת המייל */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Email Address:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // עדכון ערך המייל
              placeholder="e.g., example@domain.com"
              required
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
            />
          </div>

          {/* כפתור שליחה */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
          >
            {isLoading ? 'Sending Request...' : 'Send Verification Code'}
          </button>
        </form>

        {/* הודעות הצלחה/שגיאה */}
        {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
        {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;
