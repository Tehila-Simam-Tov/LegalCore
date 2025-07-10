// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password length
//     if (password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isFormValid = username && email && password;

//   return (
//     <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
//       <h2 style={{ textAlign: 'center' }}>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Username:</label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//         </div>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Email:</label>
//           <input
//             type="text"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//         </div>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading || !isFormValid}
//           style={{
//             width: '100%',
//             padding: '10px',
//             backgroundColor: !isFormValid ? '#ccc' : (loading ? '#aaa' : '#007bff'),
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: !isFormValid || loading ? 'not-allowed' : 'pointer',
//             fontWeight: 'bold',
//           }}
//         >
//           {loading ? 'Loading...' : 'Register'}
//         </button>

//       </form>

//       {message && (
//         <div style={{ marginTop: '15px', color: 'green', fontWeight: 'bold', textAlign: 'center' }}>
//           ✅ {message}
//         </div>
//       )}

//       {error && (
//         <div style={{ marginTop: '15px', color: 'red', fontWeight: 'bold', textAlign: 'center' }}>
//           ❌ {error}
//         </div>
//       )}
//     </div>
//   );
// }









// export default RegisterPage;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
//       <h2 style={{ textAlign: 'center' }}>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Username:</label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//         </div>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Email:</label>
//           <input
//             type="text"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//         </div>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//           {/* Password Requirements Hint */}
//           {/* This hint is added to guide the user about the new password rules */}
//           <p style={{ fontSize: '12px', color: '#555', marginTop: '5px' }}>
//             Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//           </p>
//         </div>

//         <button
//           type="submit"
//           disabled={loading || !isFormValid}
//           style={{
//             width: '100%',
//             padding: '10px',
//             backgroundColor: !isFormValid ? '#ccc' : (loading ? '#aaa' : '#007bff'),
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: !isFormValid || loading ? 'not-allowed' : 'pointer',
//             fontWeight: 'bold',
//           }}
//         >
//           {loading ? 'Loading...' : 'Register'}
//         </button>

//       </form>

//       {message && (
//         <div style={{ marginTop: '15px', color: 'green', fontWeight: 'bold', textAlign: 'center' }}>
//           ✅ {message}
//         </div>
//       )}

//       {error && (
//         <div style={{ marginTop: '15px', color: 'red', fontWeight: 'bold', textAlign: 'center' }}>
//           ❌ {error}
//         </div>
//       )}
//     </div>
//   );
// }

// export default RegisterPage;

















// דף הרשמה כולל עיצוב מתאים


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
//       <div className="max-w-sm sm:max-w-md lg:max-w-lg w-full space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">
//         <div className="text-center">
//           {/* Logo and title section - copied from LoginPage for consistent branding */}
//           <div className="flex items-center justify-center space-x-2 mb-4 sm:mb-6">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png" // Make sure this path is correct for your project
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Create your account</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Join JustLaw today!</p>
//         </div>

//         <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium mb-1 sm:mb-2">Username:</label>
//             <input
//               id="username"
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Enter your username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email:</label>
//             <input
//               id="email"
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Enter your email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password:</label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Create a strong password"
//             />
//             {/* Password Requirements Hint with Tailwind classes for responsiveness */}
//             <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
//               Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !isFormValid}
//             className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors duration-200"
//           >
//             {loading ? 'Loading...' : 'Register'}
//           </button>
//         </form>

//         {message && (
//           <div className="text-center text-green-500 font-semibold text-sm sm:text-base mt-4">
//             ✅ {message}
//           </div>
//         )}

//         {error && (
//           <div className="text-center text-red-500 font-semibold text-sm sm:text-base mt-4">
//             ❌ {error}
//           </div>
//         )}

//         {/* Link to login page - consistent with LoginPage */}
//         <div className="text-center text-sm sm:text-base">
//           <button type="button"
//             onClick={() => navigate('/login')}
//             className="text-primary hover:text-primary/90">
//             Already have an account? Sign in
//           </button>
//         </div>
//         {/* Back to Home button - consistent with LoginPage */}
//         <div className="text-center">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RegisterPage;







// ללא רווחים מיותרים 
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     // Changed flex alignment: removed justify-center to allow content to start at the top
//     // Added pt-16 sm:pt-20 to push the form down from the very top of the screen
//     <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 sm:pb-12">
//       <div className="max-w-sm sm:max-w-md lg:max-w-lg w-full space-y-5 sm:space-y-7 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-5">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Create your account</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Join JustLaw today!</p>
//         </div>

//         <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium mb-1 sm:mb-2">Username:</label>
//             <input
//               id="username"
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Enter your username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email:</label>
//             <input
//               id="email"
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Enter your email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password:</label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
//               placeholder="Create a strong password"
//             />
//             <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
//               Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !isFormValid}
//             className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors duration-200"
//           >
//             {loading ? 'Loading...' : 'Register'}
//           </button>
//         </form>

//         {message && (
//           <div className="text-center text-green-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ✅ {message}
//           </div>
//         )}

//         {error && (
//           <div className="text-center text-red-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ❌ {error}
//           </div>
//         )}

//         <div className="text-center text-sm sm:text-base mt-4 sm:mt-6">
//           <button type="button"
//             onClick={() => navigate('/login')}
//             className="text-primary hover:text-primary/90">
//             Already have an account? Sign in
//           </button>
//         </div>
//         <div className="text-center mt-3 sm:mt-4">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RegisterPage;


















//עם התאמה למסכים גדולים מאד

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 sm:pb-12">
//       {/* Changed max-w to use screen-based widths for better scaling on very large screens.
//           Also added w-full for full width on smaller screens, and adjusted breakpoint behavior. */}
//       <div className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-screen-md 2xl:max-w-screen-lg space-y-5 sm:space-y-7 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-5">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Create your account</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Join JustLaw today!</p>
//         </div>

//         <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium mb-1 sm:mb-2">Username:</label>
//             <input
//               id="username"
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email:</label>
//             <input
//               id="email"
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password:</label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Create a strong password"
//             />
//             <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
//               Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !isFormValid}
//             className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors duration-200 text-base sm:text-lg"
//           >
//             {loading ? 'Loading...' : 'Register'}
//           </button>
//         </form>

//         {message && (
//           <div className="text-center text-green-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ✅ {message}
//           </div>
//         )}

//         {error && (
//           <div className="text-center text-red-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ❌ {error}
//           </div>
//         )}

//         <div className="text-center text-sm sm:text-base mt-4 sm:mt-6">
//           <button type="button"
//             onClick={() => navigate('/login')}
//             className="text-primary hover:text-primary/90">
//             Already have an account? Sign in
//           </button>
//         </div>
//         <div className="text-center mt-3 sm:mt-4">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RegisterPage;





// עם התאמה לסמרטפון ובלי רווחים מלמעלה
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     // Adjusted padding-top (pt) to a very small value for mobile, increasing slightly for larger screens.
//     // pt-4 (16px) for mobile, sm:pt-8 (32px) for small screens and up.
//     <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-8 sm:pb-12">
//       {/* Kept the max-w classes as previously optimized for wider screens */}
//       <div className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-screen-md 2xl:max-w-screen-lg space-y-5 sm:space-y-7 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-5">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Create your account</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Join JustLaw today!</p>
//         </div>

//         <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium mb-1 sm:mb-2">Username:</label>
//             <input
//               id="username"
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               // Added text-base sm:text-lg for input text size responsiveness.
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email:</label>
//             <input
//               id="email"
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               // Added text-base sm:text-lg for input text size responsiveness.
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password:</label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               // Added text-base sm:text-lg for input text size responsiveness.
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Create a strong password"
//             />
//             <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
//               Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !isFormValid}
//             // Added text-base sm:text-lg for button text size responsiveness.
//             className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors duration-200 text-base sm:text-lg"
//           >
//             {loading ? 'Loading...' : 'Register'}
//           </button>
//         </form>

//         {message && (
//           <div className="text-center text-green-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ✅ {message}
//           </div>
//         )}

//         {error && (
//           <div className="text-center text-red-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ❌ {error}
//           </div>
//         )}

//         <div className="text-center text-sm sm:text-base mt-4 sm:mt-6">
//           <button type="button"
//             onClick={() => navigate('/login')}
//             className="text-primary hover:text-primary/90">
//             Already have an account? Sign in
//           </button>
//         </div>
//         <div className="text-center mt-3 sm:mt-4">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RegisterPage;






// //בלי ררוחים מלמעלה ומלמטה
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function RegisterPage() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Helper function for detailed password strength error messages
//   const getPasswordStrengthError = (pwd: string): string => {
//     if (pwd.length < 8) {
//       return 'Password must be at least 8 characters long.';
//     }
//     if (!/(?=.*[a-z])/.test(pwd)) {
//       return 'Password must include at least one lowercase letter.';
//     }
//     if (!/(?=.*[A-Z])/.test(pwd)) {
//       return 'Password must include at least one uppercase letter.';
//     }
//     if (!/(?=.*\d)/.test(pwd)) {
//       return 'Password must include at least one number.';
//     }
//     if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
//       return 'Password must include at least one special character (!@#$%^&*()_+).';
//     }
//     return ''; // No error
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     // Check if all fields are filled
//     if (!username || !email || !password) {
//       setError('Please fill in username, email, and password.');
//       return;
//     }

//     // Validate email format
//     if (!emailRegex.test(email)) {
//       setError('Invalid email address');
//       return;
//     }

//     // Validate password strength using the helper function
//     const passwordStrengthError = getPasswordStrengthError(password);
//     if (passwordStrengthError) {
//       setError(passwordStrengthError);
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.error || 'General registration error');
//       } else {
//         setMessage('Registration successful!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         setTimeout(() => {
//           navigate('/');
//         }, 2000); // 2000 milliseconds = 2 seconds

//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Determine if the form is valid to enable the button (beyond just filled fields)
//   // This now includes the full password regex validation
//   const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

//   return (
//     // Changed pb-8 sm:pb-12 to pb-4 sm:pb-8 to reduce bottom padding for mobile.
//     // The top padding (pt-4 sm:pt-8) remains the same for consistency with the LoginPage.
//     <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-4 sm:pb-8">
//       <div className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-screen-md 2xl:max-w-screen-lg space-y-5 sm:space-y-7 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-3 sm:mb-5">
//             <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Create your account</h2>
//           <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Join JustLaw today!</p>
//         </div>

//         <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium mb-1 sm:mb-2">Username:</label>
//             <input
//               id="username"
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your username"
//             />
//           </div>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email:</label>
//             <input
//               id="email"
//               type="text"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Enter your email"
//             />
//           </div>
//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password:</label>
//             <input
//               id="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
//               placeholder="Create a strong password"
//             />
//             <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
//               Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !isFormValid}
//             className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors duration-200 text-base sm:text-lg"
//           >
//             {loading ? 'Loading...' : 'Register'}
//           </button>
//         </form>

//         {message && (
//           <div className="text-center text-green-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ✅ {message}
//           </div>
//         )}

//         {error && (
//           <div className="text-center text-red-500 font-semibold text-sm sm:text-base mt-3 sm:mt-4">
//             ❌ {error}
//           </div>
//         )}

//         <div className="text-center text-sm sm:text-base mt-4 sm:mt-6">
//           <button type="button"
//             onClick={() => navigate('/login')}
//             className="text-primary hover:text-primary/90">
//             Already have an account? Sign in
//           </button>
//         </div>
//         <div className="text-center mt-3 sm:mt-4">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
//           >
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default RegisterPage;









// קומפוננטת התחברות - מציגה טופס התחברות עם אפשרות לגוגל, ומבצעת אימות מול השרת

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleSignInButton from '../../components/Button/GoogleSignInButton';

function LoginPage() {
  // מצבים עבור שדות טופס, הודעות, טעינה
  const [username, setUsername] = useState(''); // מצב לשם משתמש (לא בשימוש בטופס)
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null); // הודעת הצלחה
  const [error, setError] = useState<string | null>(null); // הודעת שגיאה
  const [loading, setLoading] = useState(false); // מצב טעינה

  const navigate = useNavigate(); // ניווט בין דפים

  const handleLoginSuccess = () => {
    console.log("Login successful! Navigating to home.");
    navigate('/'); // מעבר לעמוד הבית לאחר התחברות
  };

  // טיפול בשליחת טופס התחברות
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // ביטול רענון ברירת מחדל
    setMessage(null);
    setError(null);

    if (!email || !password) return; // בדיקה ששדות לא ריקים

    try {
      setLoading(true); // תחילת טעינה

      // שליחת בקשת התחברות לשרת
      const response = await fetch('http://localhost:3001/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // טיפול בשגיאות לפי קוד סטטוס
      if (!response.ok) {
        if (response.status === 401) setError('Incorrect email or password.');
        else if (response.status === 403 && data?.error === 'AccountBlocked') setError('Your account is blocked. Please contact the administrator.');
        else if (response.status === 403 && data?.error === 'TokenExpired') setError('Your session has expired. Please log in again.');
        else if (response.status >= 500) setError('Server error. Please try again later.');
        else setError(data.error || 'An unknown error occurred during login.');
      } else {
        // התחברות הצליחה
        setMessage('Successfully logged in!');
        setUsername('');
        setEmail('');
        setPassword('');

        // שמירת טוקן ופרטי משתמש בלוקל סטורג'
        localStorage.setItem('jwtToken', data.token);
        if (data.user) {
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userName', data.user.username);
          localStorage.setItem('userEmail', data.user.email);
        }

        setTimeout(() => navigate('/'), 2000); // מעבר הביתה לאחר השהיה קצרה
      }
    } catch (err) {
      setError('Server connection error'); // שגיאה כללית בתקשורת
    } finally {
      setLoading(false); // סיום טעינה
    }
  };

  return (
    // מעטפת דף התחברות - עיצוב רספונסיבי
    <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-8 sm:pb-12">
      <div className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-screen-md 2xl:max-w-screen-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">

        {/* לוגו וכותרת דף */}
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
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Sign in to your account</h2>
          <p className="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">Welcome back to JustLaw</p>
        </div>

        {/* טופס התחברות עם אימייל וסיסמה */}
        <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1 sm:mb-2">Email address</label>
            <input
              id="email"
              type="email"
              required
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1 sm:mb-2">Password</label>
            <input
              id="password"
              type="password"
              required
              className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background border border-border rounded-md text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base sm:text-lg"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* קישור לעמוד איפוס סיסמה */}
            <button
              type="button"
              onClick={() => navigate('/reset-password')}
              className="mt-1 sm:mt-2 text-primary hover:text-primary/90 text-xs sm:text-sm underline"
            >
              Forgot password?
            </button>
          </div>

          {/* כפתור התחברות */}
          <button
            type="submit"
            disabled={loading || !email || !password}
            className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors duration-200 text-base sm:text-lg"
          >
            {loading ? 'Loading...' : 'Sign in'}
          </button>
        </form>

        {/* כפתור התחברות עם גוגל */}
        <div className="text-center">
          <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />
        </div>

        {/* הצגת הודעת הצלחה או שגיאה */}
        {message && (
          <div className="text-center text-green-500 font-semibold text-sm sm:text-base"> {message}</div>
        )}
        {error && (
          <div className="text-center text-red-500 font-semibold text-sm sm:text-base"> {error}</div>
        )}

        {/* קישור לעמוד הרשמה */}
        <div className="text-center text-sm sm:text-base">
          <button type="button"
            onClick={() => navigate('/signup')}
            className="text-primary hover:text-primary/90">
            Don't have an account? Sign up
          </button>
        </div>

        {/* כפתור חזרה לעמוד הבית */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 sm:h-10 px-4 py-2 w-full rounded-md text-muted-foreground transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
