// // src/components/SetNewPassword.tsx
// import React, { useState } from 'react';
// import axios from 'axios';

// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;

// interface SetNewPasswordProps {
//   email: string;
//   onPasswordReset: () => void;
// }



// const SetNewPassword: React.FC<SetNewPasswordProps> = ({ email, onPasswordReset }) => {
//   const [newPassword, setNewPassword] = useState<string>('');
//   const [confirmPassword, setConfirmPassword] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const getPasswordStrengthError = (password: string): string => {
//     if (password.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(password)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(password)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(password)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(password)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     if (newPassword !== confirmPassword) {
//       setError('Passwords do not match. Please ensure both fields are identical.');
//       setIsLoading(false);
//       return;
//     }

//     const strengthError = getPasswordStrengthError(newPassword);
//     if (strengthError) {
//       setError(strengthError);
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/reset-password', {
//         email,
//         newPassword
//       });

//       setMessage(response.data.message || 'Your password has been successfully reset!');
//       setError('');
//       onPasswordReset();

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to set new password. Please try again.');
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
//       <h2 className="text-3xl font-bold text-center">Set New Password</h2>
//       <p className="mt-2 text-muted-foreground text-center">
//         Please enter and confirm your new password for **{email}**.
//       </p>
//       {/* Password Requirements Hint */}
//       <p className="text-sm text-muted-foreground mb-4 text-center">
//         **Password Requirements:** At least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special character (!@#$%^&*()_+).
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div>
//           <label htmlFor="newPassword" className="block text-sm font-medium mb-2">New Password:</label>
//           <input
//             type="password"
//             id="newPassword"
//             value={newPassword}
//             onChange={(e) => setNewPassword(e.target.value)}
//             placeholder="Enter your new password"
//             required
//             className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//           />
//         </div>
//         <div>
//           <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">Confirm New Password:</label>
//           <input
//             type="password"
//             id="confirmPassword"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             placeholder="Re-enter your new password"
//             required
//             className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//           />
//         </div>
//         <button
//           type="submit"
//           disabled={isLoading || !newPassword || newPassword !== confirmPassword || !passwordRegex.test(newPassword)}
//           className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors"
//         >
//           {isLoading ? 'Setting Password...' : 'Set New Password'}
//         </button>
//       </form>
//       {message && <p className="text-center text-green-600 mt-4">✅ {message}</p>}
//       {error && <p className="text-center text-red-600 mt-4">❌ {error}</p>}
//     </div>
//   );
// };

// export default SetNewPassword;












// // // כולל רספונסיביות
// import React, { useState } from 'react';
// import axios from 'axios';

// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;

// interface SetNewPasswordProps {
//   email: string;
//   onPasswordReset: () => void;
// }

// const SetNewPassword: React.FC<SetNewPasswordProps> = ({ email, onPasswordReset }) => {
//   const [newPassword, setNewPassword] = useState<string>('');
//   const [confirmPassword, setConfirmPassword] = useState<string>('');
//   const [message, setMessage] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [isLoading, setIsLoading] = useState<boolean>(false);

//   const getPasswordStrengthError = (password: string): string => {
//     if (password.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(password)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(password)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(password)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(password)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage('');
//     setError('');
//     setIsLoading(true);

//     if (newPassword !== confirmPassword) {
//       setError('Passwords do not match. Please ensure both fields are identical.');
//       setIsLoading(false);
//       return;
//     }

//     const strengthError = getPasswordStrengthError(newPassword);
//     if (strengthError) {
//       setError(strengthError);
//       setIsLoading(false);
//       return;
//     }

//     try {
//       const response = await axios.post('http://localhost:3001/api/reset/reset-password', {
//         email,
//         newPassword
//       });

//       setMessage(response.data.message || 'Your password has been successfully reset!');
//       setError('');
//       onPasswordReset();

//     } catch (err: any) {
//       if (err.response) {
//         setError(err.response.data.error || 'Failed to set new password. Please try again.');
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
//     <div className="min-h-[auto] flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-8 pb-52 sm:pt-0 sm:pb-16 sm:min-h-screen">
//       <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl space-y-6 sm:space-y-8 p-0 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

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
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Set New Password</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
//             Please enter and confirm your new password for **{email}**.
//           </p>
//         </div>

//         <p className="text-sm sm:text-base text-muted-foreground mb-4 text-center">
//           **Password Requirements:** At least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special character (!@#$%^&*()_+).
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
//           <div>
//             <label htmlFor="newPassword" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">New Password:</label>
//             <input
//               type="password"
//               id="newPassword"
//               value={newPassword}
//               onChange={(e) => setNewPassword(e.target.value)}
//               placeholder="Enter your new password"
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//             />
//           </div>
//           <div>
//             <label htmlFor="confirmPassword" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Confirm New Password:</label>
//             <input
//               type="password"
//               id="confirmPassword"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               placeholder="Re-enter your new password"
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={isLoading || !newPassword || newPassword !== confirmPassword || !passwordRegex.test(newPassword)}
//             className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
//           >
//             {isLoading ? 'Setting Password...' : 'Set New Password'}
//           </button>
//         </form>

//         {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
//         {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
//       </div>
//     </div>
//   );
// };

// export default SetNewPassword;







// קומפוננטה להזנת סיסמה חדשה כחלק מתהליך איפוס סיסמה

import React, { useState } from 'react';
import axios from 'axios';

// ביטוי רגולרי לבדיקה שהסיסמה עומדת בדרישות חוזק
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;

interface SetNewPasswordProps {
  email: string; // כתובת האימייל של המשתמש
  onPasswordReset: () => void; // פעולה לביצוע לאחר איפוס מוצלח
}

const SetNewPassword: React.FC<SetNewPasswordProps> = ({ email, onPasswordReset }) => {
  // סטייטים להזנת סיסמאות, הודעות שגיאה, טעינה וכו'
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // פונקציה לבדיקת חוזק הסיסמה ולשליחת הודעה מתאימה
  const getPasswordStrengthError = (password: string): string => {
    if (password.length < 8) return 'Password must be at least 8 characters long.';
    if (!/(?=.*[a-z])/.test(password)) return 'Password must include at least one lowercase letter.';
    if (!/(?=.*[A-Z])/.test(password)) return 'Password must include at least one uppercase letter.';
    if (!/(?=.*\d)/.test(password)) return 'Password must include at least one number.';
    if (!/(?=.*[!@#$%^&*()_+])/.test(password)) return 'Password must include at least one special character (!@#$%^&*()_+).';
    return '';
  };

  // שליחת הטופס לשרת לאיפוס סיסמה
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please ensure both fields are identical.');
      setIsLoading(false);
      return;
    }

    const strengthError = getPasswordStrengthError(newPassword);
    if (strengthError) {
      setError(strengthError);
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/api/reset/reset-password', {
        email,
        newPassword
      });

      setMessage(response.data.message || 'Your password has been successfully reset!');
      setError('');
      onPasswordReset(); // מעבר לשלב הבא
    } catch (err: any) {
      // טיפול בשגיאות מהשרת או מתקשורת
      if (err.response) {
        setError(err.response.data.error || 'Failed to set new password. Please try again.');
      } else if (err.request) {
        setError('Could not connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred.');
      }
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // תצוגה רספונסיבית של טופס איפוס הסיסמה
    <div className="min-h-[auto] flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-8 pb-52 sm:pt-0 sm:pb-16 sm:min-h-screen">
      <div className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl space-y-6 sm:space-y-8 p-0 sm:p-8 md:p-10 bg-card border border-border rounded-lg shadow-xl text-card-foreground">

        {/* לוגו וכותרת הדף */}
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
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Set New Password</h2>
          <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
            Please enter and confirm your new password for <strong>{email}</strong>.
          </p>
        </div>

        {/* דרישות סיסמה */}
        <p className="text-sm sm:text-base text-muted-foreground mb-4 text-center">
          <strong>Password Requirements:</strong> At least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special character (!@#$%^&*()_+).
        </p>

        {/* טופס להזנת הסיסמה החדשה */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="newPassword" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">New Password:</label>
            <input
              type="password"
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
              required
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm sm:text-base font-medium mb-1 sm:mb-2">Confirm New Password:</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your new password"
              required
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
            />
          </div>

          {/* כפתור שליחה */}
          <button
            type="submit"
            disabled={isLoading || !newPassword || newPassword !== confirmPassword || !passwordRegex.test(newPassword)}
            className="w-full h-9 sm:h-10 px-4 py-2 sm:px-5 sm:py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors text-base sm:text-lg"
          >
            {isLoading ? 'Setting Password...' : 'Set New Password'}
          </button>
        </form>

        {/* הודעות הצלחה או שגיאה */}
        {message && <p className="text-center text-green-600 mt-3 sm:mt-4 text-sm sm:text-base">✅ {message}</p>}
        {error && <p className="text-center text-red-600 mt-3 sm:mt-4 text-sm sm:text-base">❌ {error}</p>}
      </div>
    </div>
  );
};

export default SetNewPassword;
