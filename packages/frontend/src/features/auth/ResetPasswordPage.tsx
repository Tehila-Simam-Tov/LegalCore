// // src/components/ResetPasswordPage.tsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ForgotPassword from './ForgotPassword';
// import VerifyCode from './VerifyCode';
// import SetNewPassword from './SetNewPassword';

// type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

// function ResetPasswordPage() {
//   const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');
//   const [emailForReset, setEmailForReset] = useState<string>('');

//   const navigate = useNavigate();

//   const handleCodeSent = (email: string) => {
//     setEmailForReset(email);
//     setCurrentStep('verifyCode');
//   };

//   const handleCodeVerified = () => {
//     setCurrentStep('setNewPassword');
//   };

//   const handlePasswordReset = () => {
//     setCurrentStep('success');
//   };

//   return (
//     // Outer div for the entire page background and centering
//     <div className="min-h-screen flex items-center justify-center bg-background px-6">
//       <div className="max-w-md w-full">
//         {/* Company Logo and Name - Copied from LoginPage */}
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center space-x-2 mb-6">
//             <div className="w-12 h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png" // Ensure this path is correct, or use the original if you prefer
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-xl font-bold text-primary">JustLaw</span>
//           </div>
//         </div>

//         {currentStep === 'request' && (
//           <ForgotPassword onCodeSent={handleCodeSent} />
//         )}

//         {currentStep === 'verifyCode' && (
//           <VerifyCode
//             email={emailForReset}
//             onCodeVerified={handleCodeVerified}
//             onResendCode={handleCodeSent}
//             onBackToForgot={() => setCurrentStep('request')}
//           />
//         )}

//         {currentStep === 'setNewPassword' && (
//           <SetNewPassword
//             email={emailForReset}
//             onPasswordReset={handlePasswordReset}
//           />
//         )}

//         {currentStep === 'success' && (
//           <div className="text-center p-8 bg-background border border-border rounded-lg shadow-lg text-foreground space-y-6">
//             <h2 className="text-3xl font-bold text-center text-green-500">Password Reset Successful!</h2>
//             <p className="mt-2 text-muted-foreground text-center">Your password has been successfully reset. You can now log in with your new password.</p>
//             <button
//               onClick={() => navigate('/login')}
//               className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors"
//             >
//               Go to Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ResetPasswordPage;







// רספונסיבי
// src/components/ResetPasswordPage.tsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ForgotPassword from './ForgotPassword'; // Make sure this includes the logo and responsive styling
// import VerifyCode from './VerifyCode';     // !! MUST BE UPDATED FOR RESPONSIVENESS AND LOGO !!
// import SetNewPassword from './SetNewPassword'; // !! MUST BE UPDATED FOR RESPONSIVENESS AND LOGO !!

// type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

// function ResetPasswordPage() {
//   const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');
//   const [emailForReset, setEmailForReset] = useState<string>('');

//   const navigate = useNavigate();

//   const handleCodeSent = (email: string) => {
//     setEmailForReset(email);
//     setCurrentStep('verifyCode');
//   };

//   const handleCodeVerified = () => {
//     setCurrentStep('setNewPassword');
//   };

//   const handlePasswordReset = () => {
//     setCurrentStep('success');
//   };

//   return (
//     // Outer div for the entire page background and centering
//     // Added responsive padding (px, pt, pb) here, as this is the main layout for the full page.
//     // The inner components will then manage their own form containers.
//     <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16 pb-8 sm:pb-12">
//       {/*
//         This div is now just a wrapper for the current step component.
//         It does NOT apply max-w or specific styling that duplicates what's inside ForgotPassword etc.
//         It ensures the content takes full width within the page's padding.
//       */}
//       <div className="w-full flex justify-center"> {/* Added flex justify-center to ensure child components are centered */}

//         {currentStep === 'request' && (
//           // ForgotPassword is expected to have its own styling and logo
//           <ForgotPassword onCodeSent={handleCodeSent} />
//         )}

//         {currentStep === 'verifyCode' && (
//           // VerifyCode MUST implement its own responsive container and logo, similar to ForgotPassword
//           <VerifyCode
//             email={emailForReset}
//             onCodeVerified={handleCodeVerified}
//             onResendCode={handleCodeSent}
//             onBackToForgot={() => setCurrentStep('request')}
//           />
//         )}

//         {currentStep === 'setNewPassword' && (
//           // SetNewPassword MUST implement its own responsive container and logo, similar to ForgotPassword
//           <SetNewPassword
//             email={emailForReset}
//             onPasswordReset={handlePasswordReset}
//           />
//         )}

//         {currentStep === 'success' && (
//           // The success message div, which now fully resembles a form container
//           <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">
//             {/* Logo and Title for Success page - consistent with ForgotPassword */}
//             <div className="text-center">
//               <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//                 <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//                   <img
//                     src="/company_logo.png"
//                     alt="JustLaw Logo"
//                     className="w-full h-full object-contain brightness-0 invert"
//                   />
//                 </div>
//                 <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//               </div>
//               <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-green-500">Password Reset Successful!</h2>
//               <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Your password has been successfully reset. You can now log in with your new password.</p>
//             </div>
//             {/* End Logo and Title for Success page */}

//             <button
//               onClick={() => navigate('/login')}
//               className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors text-base sm:text-lg"
//             >
//               Go to Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ResetPasswordPage;








// עם קצוץ רווחים


// // src/components/ResetPasswordPage.tsx
// // src/components/ResetPasswordPage.tsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ForgotPassword from './ForgotPassword'; // Make sure this includes the logo and responsive styling
// import VerifyCode from './VerifyCode';     // !! MUST BE UPDATED FOR RESPONSIVENESS AND LOGO !!
// import SetNewPassword from './SetNewPassword'; // !! MUST BE UPDATED FOR RESPONSIVENESS AND LOGO !!

// type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

// function ResetPasswordPage() {
//   const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');
//   const [emailForReset, setEmailForReset] = useState<string>('');

//   const navigate = useNavigate();

//   const handleCodeSent = (email: string) => {
//     setEmailForReset(email);
//     setCurrentStep('verifyCode');
//   };

//   const handleCodeVerified = () => {
//     setCurrentStep('setNewPassword');
//   };

//   const handlePasswordReset = () => {
//     setCurrentStep('success');
//   };

//   return (
//     // Outer div for the entire page background and centering
//     // Adjusted pt and pb to be very small for mobile (pt-4, pb-4)
//     // and slightly larger for sm screens (sm:pt-8, sm:pb-8).
//     <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-4 sm:pb-8">
//       <div className="w-full flex justify-center">

//         {currentStep === 'request' && (
//           <ForgotPassword onCodeSent={handleCodeSent} />
//         )}

//         {currentStep === 'verifyCode' && (
//           // VerifyCode MUST implement its own responsive container and logo, similar to ForgotPassword
//           <VerifyCode
//             email={emailForReset}
//             onCodeVerified={handleCodeVerified}
//             onResendCode={handleCodeSent}
//             onBackToForgot={() => setCurrentStep('request')}
//           />
//         )}

//         {currentStep === 'setNewPassword' && (
//           // SetNewPassword MUST implement its own responsive container and logo, similar to ForgotPassword
//           <SetNewPassword
//             email={emailForReset}
//             onPasswordReset={handlePasswordReset}
//           />
//         )}

//         {currentStep === 'success' && (
//           // The success message div, which now fully resembles a form container
//           <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">
//             {/* Logo and Title for Success page - consistent with ForgotPassword */}
//             <div className="text-center">
//               <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//                 <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//                   <img
//                     src="/company_logo.png"
//                     alt="JustLaw Logo"
//                     className="w-full h-full object-contain brightness-0 invert"
//                   />
//                 </div>
//                 <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//               </div>
//               <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-green-500">Password Reset Successful!</h2>
//               <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Your password has been successfully reset. You can now log in with your new password.</p>
//             </div>
//             {/* End Logo and Title for Success page */}

//             <button
//               onClick={() => navigate('/login')}
//               className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors text-base sm:text-lg"
//             >
//               Go to Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ResetPasswordPage;












// // ללא רווחים
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import ForgotPassword from './ForgotPassword';
// import VerifyCode from './VerifyCode';
// import SetNewPassword from './SetNewPassword';

// type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

// function ResetPasswordPage() {
//   const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');
//   const [emailForReset, setEmailForReset] = useState<string>('');

//   const navigate = useNavigate();

//   const handleCodeSent = (email: string) => {
//     setEmailForReset(email);
//     setCurrentStep('verifyCode');
//   };

//   const handleCodeVerified = () => {
//     setCurrentStep('setNewPassword');
//   };

//   const handlePasswordReset = () => {
//     setCurrentStep('success');
//   };

//   return (
//     // Outer div for the entire page background and centering.
//     // KEY CHANGES:
//     // 1. min-h-[auto] for mobile (height adjusts to content), sm:min-h-screen for larger screens.
//     // 2. Removed default justify-center, added sm:justify-center (aligns to top on mobile, centered on larger screens).
//     // 3. pt-0 pb-0 for mobile (NO top/bottom padding), sm:pt-8 sm:pb-8 for larger screens.
//     <div className="min-h-[auto] sm:min-h-screen flex flex-col items-center sm:justify-center bg-background px-4 sm:px-6 lg:px-8 pt-0 pb-0 sm:pt-0 sm:pb-8">
//       <div className="w-full flex justify-center">

//         {currentStep === 'request' && (
//           <ForgotPassword onCodeSent={handleCodeSent} />
//         )}

//         {currentStep === 'verifyCode' && (
//           // IMPORTANT: VerifyCode MUST also implement its own responsive container and logo,
//           // with appropriate padding/margins, similar to ForgotPassword.
//           <VerifyCode
//             email={emailForReset}
//             onCodeVerified={handleCodeVerified}
//             onResendCode={handleCodeSent}
//             onBackToForgot={() => setCurrentStep('request')}
//           />
//         )}

//         {currentStep === 'setNewPassword' && (
//           // IMPORTANT: SetNewPassword MUST also implement its own responsive container and logo,
//           // with appropriate padding/margins, similar to ForgotPassword.
//           <SetNewPassword
//             email={emailForReset}
//             onPasswordReset={handlePasswordReset}
//           />
//         )}

//         {currentStep === 'success' && (
//           // The success message div, which now fully resembles a form container
//           // Ensure these classes match your desired aesthetic for forms (e.g., from ForgotPassword).
//           <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-8 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground mt-16 mb-32">
//             {/* Logo and Title for Success page - consistent with ForgotPassword */}
//             <div className="text-center">
//               <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//                 <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//                   <img
//                     src="/company_logo.png"
//                     alt="JustLaw Logo"
//                     className="w-full h-full object-contain brightness-0 invert"
//                   />
//                 </div>
//                 <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//               </div>
//               <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-green-500">Password Reset Successful!</h2>
//               <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Your password has been successfully reset. You can now log in with your new password.</p>
//             </div>
//             {/* End Logo and Title for Success page */}

//             <button
//               onClick={() => navigate('/login')}
//               className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors text-base sm:text-lg"
//             >
//               Go to Login
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ResetPasswordPage;






// קומפוננטת דף איפוס סיסמה - ניהול שלבי תהליך האיפוס (שליחה, אימות, סיסמה חדשה, הצלחה)

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword';
import VerifyCode from './VerifyCode';
import SetNewPassword from './SetNewPassword';

// סוג לשלבים השונים בתהליך האיפוס
type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

function ResetPasswordPage() {
  // שלב נוכחי בתהליך
  const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');

  // אימייל של המשתמש שנשלח לו קוד
  const [emailForReset, setEmailForReset] = useState<string>('');

  const navigate = useNavigate();

  // מעבר לשלב אימות קוד
  const handleCodeSent = (email: string) => {
    setEmailForReset(email);
    setCurrentStep('verifyCode');
  };

  // מעבר לשלב הגדרת סיסמה חדשה
  const handleCodeVerified = () => {
    setCurrentStep('setNewPassword');
  };

  // מעבר לשלב הצלחה
  const handlePasswordReset = () => {
    setCurrentStep('success');
  };

  return (
    // מעטפת רספונסיבית לכל הדף
    <div className="min-h-[auto] sm:min-h-screen flex flex-col items-center sm:justify-center bg-background px-4 sm:px-6 lg:px-8 pt-0 pb-0 sm:pt-0 sm:pb-8">
      <div className="w-full flex justify-center">

        {/* שלב ראשון: שליחת בקשה לאיפוס סיסמה */}
        {currentStep === 'request' && (
          <ForgotPassword onCodeSent={handleCodeSent} />
        )}

        {/* שלב שני: הזנת קוד שנשלח למייל */}
        {currentStep === 'verifyCode' && (
          <VerifyCode
            email={emailForReset}
            onCodeVerified={handleCodeVerified}
            onResendCode={handleCodeSent}
            onBackToForgot={() => setCurrentStep('request')}
          />
        )}

        {/* שלב שלישי: הזנת סיסמה חדשה */}
        {currentStep === 'setNewPassword' && (
          <SetNewPassword
            email={emailForReset}
            onPasswordReset={handlePasswordReset}
          />
        )}

        {/* שלב רביעי: הודעה על הצלחת שינוי הסיסמה */}
        {currentStep === 'success' && (
          <div className="w-full max-w-sm sm:max-w-md md:max-w-lg space-y-6 sm:space-y-8 p-8 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground mt-16 mb-32">

            {/* כותרת עם לוגו והודעת הצלחה */}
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
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-green-500">Password Reset Successful!</h2>
              <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
                Your password has been successfully reset. You can now log in with your new password.
              </p>
            </div>
            {/* סיום כותרת */}

            {/* כפתור מעבר לדף התחברות */}
            <button
              onClick={() => navigate('/login')}
              className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors text-base sm:text-lg"
            >
              
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPasswordPage;
