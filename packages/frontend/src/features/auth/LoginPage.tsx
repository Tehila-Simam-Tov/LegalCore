// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import GoogleSignInButton from '../../components/Button/GoogleSignInButton';

// function LoginPage() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   // This function will run when GoogleSignInButton reports a successful login
//   const handleLoginSuccess = () => {
//     console.log("Login successful! Navigating to home.");
//     navigate('/');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     if (!email || !password) {
//       // setError('Please enter both email and password.');
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         if (response.status === 401) {
//           // Basic error: wrong email or password
//           setError('Incorrect email or password.');
//         } else if (response.status === 403 && data?.error === 'AccountBlocked') {
//           // Account blocked
//           setError('Your account is blocked. Please contact the administrator.');
//         } else if (response.status === 403 && data?.error === 'TokenExpired') {
//           // Token expired
//           setError('Your session has expired. Please log in again.');
//         } else if (response.status >= 500) {
//           // General server error (500 and above)
//           setError('Server error. Please try again later.');
//         } else {
//           // Any other error
//           setError(data.error || 'An unknown error occurred during login.');
//         }
//       }
//       else {
//         setMessage('Successfully logged in!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         // ✅ Save token
//         localStorage.setItem('jwtToken', data.token);

//         if (data.user) {
//           localStorage.setItem('userId', data.user.id);
//           localStorage.setItem('userName', data.user.username);
//           localStorage.setItem('userEmail', data.user.email);
//         }

//         setTimeout(() => {
//           navigate('/');
//         }, 2000);
//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{
//       maxWidth: '400px',
//       margin: '40px auto',
//       padding: '20px',
//       border: '1px solid #ddd',
//       borderRadius: '8px'
//     }}>
//       <h2 style={{ textAlign: 'center' }}>Login</h2>

//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '10px' }}>
//           <label>Email:</label>
//           <input
//             type="text"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             style={{
//               width: '100%',
//               padding: '8px',
//               borderRadius: '4px',
//               border: '1px solid #ccc'
//             }}
//             autoComplete="username"
//           />
//         </div>

//         <div style={{ marginBottom: '10px' }}>
//           <label>Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={{
//               width: '100%',
//               padding: '8px',
//               borderRadius: '4px',
//               border: '1px solid #ccc'
//             }}
//             autoComplete="current-password"
//           />

//           <button
//             type="button"
//             onClick={() => navigate('/reset-password')}
//             style={{
//               marginTop: '8px',
//               background: 'none',
//               border: 'none',
//               color: '#007bff',
//               textDecoration: 'underline',
//               cursor: 'pointer',
//               fontSize: '0.9em',
//             }}
//           >
//             Forgot password?
//           </button>
//         </div>

//         <button
//           type="submit"
//           disabled={loading || !email || !password}
//           style={{
//             width: '100%',
//             padding: '10px',
//             backgroundColor: loading || !email || !password ? '#ccc' : '#007bff',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: loading || !email || !password ? 'not-allowed' : 'pointer',
//             fontWeight: 'bold',
//           }}
//         >
//           {loading ? 'Loading...' : 'Login'}
//         </button>

//       </form>

//       {/* 👇 Google login - outside the form */}
//       <div style={{ marginTop: '20px', textAlign: 'center' }}>
//         <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />

//         {localStorage.getItem('jwtToken') && (
//           <p style={{ color: 'green', marginTop: '10px' }}>You are currently logged in</p>
//         )}
//       </div>

//       {/* Messages */}
//       {message && (
//         <div style={{
//           marginTop: '15px',
//           color: 'green',
//           fontWeight: 'bold',
//           textAlign: 'center'
//         }}>
//           ✅ {message}
//         </div>
//       )}

//       {error && (
//         <div style={{
//           marginTop: '15px',
//           color: 'red',
//           fontWeight: 'bold',
//           textAlign: 'center'
//         }}>
//           ❌ {error}
//         </div>
//       )}
//     </div>
//   );
// }

// export default LoginPage;









// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import GoogleSignInButton from '../../components/Button/GoogleSignInButton';

// function LoginPage() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleLoginSuccess = () => {
//     console.log("Login successful! Navigating to home.");
//     navigate('/');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     if (!email || !password) return;

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         if (response.status === 401) setError('Incorrect email or password.');
//         else if (response.status === 403 && data?.error === 'AccountBlocked') setError('Your account is blocked. Please contact the administrator.');
//         else if (response.status === 403 && data?.error === 'TokenExpired') setError('Your session has expired. Please log in again.');
//         else if (response.status >= 500) setError('Server error. Please try again later.');
//         else setError(data.error || 'An unknown error occurred during login.');
//       } else {
//         setMessage('Successfully logged in!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         localStorage.setItem('jwtToken', data.token);
//         if (data.user) {
//           localStorage.setItem('userId', data.user.id);
//           localStorage.setItem('userName', data.user.username);
//           localStorage.setItem('userEmail', data.user.email);
//         }

//         setTimeout(() => navigate('/'), 2000);
//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background px-6">
//       <div className="max-w-md w-full space-y-8">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-6">
//             <div className="w-12 h-12 flex items-center justify-center">
//               <img src="/lovable-uploads/66dd0efd-546f-43bb-9e34-af3023b54866.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
//             </div>
//             <span className="text-xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-3xl font-bold">Sign in to your account</h2>
//           <p className="mt-2 text-muted-foreground">Welcome back to JustLaw</p>
//         </div>

//         <form className="space-y-6" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-2">Email address</label>
//             <input
//               id="email"
//               type="email"
//               required
//               className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
//             <input
//               id="password"
//               type="password"
//               required
//               className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             <button
//               type="button"
//               onClick={() => navigate('/reset-password')}
//               className="mt-2 text-primary hover:text-primary/90 text-sm underline"
//             >
//               Forgot password?
//             </button>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !email || !password}
//             className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md"
//           >
//             {loading ? 'Loading...' : 'Sign in'}
//           </button>
//         </form>

//         <div className="text-center">
//           <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />
//           {/* {localStorage.getItem('jwtToken') && (
//             <p className="text-green-600 mt-2">You are currently logged in</p>
//           )} */}
//         </div>

//         {message && (
//           <div className="text-center text-green-600 font-bold">✅ {message}</div>
//         )}

//         {error && (
//           <div className="text-center text-red-600 font-bold">❌ {error}</div>
//         )}

//         <div className="text-center">
//           <button type="button" className="text-primary hover:text-primary/90">Don't have an account? Sign up</button>
//         </div>
//         <div className="text-center">
//           <button className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full rounded-md">
//             Back to Home
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;







// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import GoogleSignInButton from '../../components/Button/GoogleSignInButton';

// function LoginPage() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleLoginSuccess = () => {
//     console.log("Login successful! Navigating to home.");
//     navigate('/');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     if (!email || !password) return;

//     try {
//       setLoading(true);
//       const response = await fetch('http://localhost:3001/api/users/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         if (response.status === 401) setError('Incorrect email or password.');
//         else if (response.status === 403 && data?.error === 'AccountBlocked') setError('Your account is blocked. Please contact the administrator.');
//         else if (response.status === 403 && data?.error === 'TokenExpired') setError('Your session has expired. Please log in again.');
//         else if (response.status >= 500) setError('Server error. Please try again later.');
//         else setError(data.error || 'An unknown error occurred during login.');
//       } else {
//         setMessage('Successfully logged in!');
//         setUsername('');
//         setEmail('');
//         setPassword('');

//         localStorage.setItem('jwtToken', data.token);
//         if (data.user) {
//           localStorage.setItem('userId', data.user.id);
//           localStorage.setItem('userName', data.user.username);
//           localStorage.setItem('userEmail', data.user.email);
//         }

//         setTimeout(() => navigate('/'), 2000);
//       }
//     } catch (err) {
//       setError('Server connection error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background px-6">
//       <div className="max-w-md w-full space-y-8">
//         <div className="text-center">
//           <div className="flex items-center justify-center space-x-2 mb-6">
//             <div className="w-12 h-12 flex items-center justify-center">
//               <img
//                 src="/company_logo.png"
//                 alt="JustLaw Logo"
//                 className="w-full h-full object-contain brightness-0 invert"
//               />
//             </div>
//             <span className="text-xl font-bold text-primary">JustLaw</span>
//           </div>
//           <h2 className="text-3xl font-bold">Sign in to your account</h2>
//           <p className="mt-2 text-muted-foreground">Welcome back to JustLaw</p>
//         </div>

//         <form className="space-y-6" onSubmit={handleSubmit}>
//           <div>
//             <label htmlFor="email" className="block text-sm font-medium mb-2">Email address</label>
//             <input
//               id="email"
//               type="email"
//               required
//               className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
//             <input
//               id="password"
//               type="password"
//               required
//               className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             <button
//               type="button"
//               onClick={() => navigate('/reset-password')}
//               className="mt-2 text-primary hover:text-primary/90 text-sm underline"
//             >
//               Forgot password?
//             </button>
//           </div>

//           <button
//             type="submit"
//             disabled={loading || !email || !password}
//             className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md"
//           >
//             {loading ? 'Loading...' : 'Sign in'}
//           </button>
//         </form>

//         <div className="text-center">
//           <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />
//         </div>

//         {message && (
//           <div className="text-center text-white font-bold"> {message}</div>
//         )}

//         {error && (
//           <div className="text-center text-white font-bold"> {error}</div>
//         )}

//         <div className="text-center">
//           <button type="button" className="text-primary hover:text-primary/90">
//             Don't have an account? Sign up
//           </button>
//         </div>
//         <div className="text-center">
//           <button
//             type="button"
//             onClick={() => navigate('/')}
//             className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full rounded-md text-white"
//           >
//             Back to Home

            
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;









import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleSignInButton from '../../components/Button/GoogleSignInButton';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    console.log("Login successful! Navigating to home.");
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!email || !password) return;

    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) setError('Incorrect email or password.');
        else if (response.status === 403 && data?.error === 'AccountBlocked') setError('Your account is blocked. Please contact the administrator.');
        else if (response.status === 403 && data?.error === 'TokenExpired') setError('Your session has expired. Please log in again.');
        else if (response.status >= 500) setError('Server error. Please try again later.');
        else setError(data.error || 'An unknown error occurred during login.');
      } else {
        setMessage('Successfully logged in!');
        setUsername('');
        setEmail('');
        setPassword('');

        localStorage.setItem('jwtToken', data.token);
        if (data.user) {
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userName', data.user.username);
          localStorage.setItem('userEmail', data.user.email);
        }

        setTimeout(() => navigate('/'), 2000);
      }
    } catch (err) {
      setError('Server connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src="/company_logo.png"
                alt="JustLaw Logo"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-xl font-bold text-primary">JustLaw</span>
          </div>
          <h2 className="text-3xl font-bold">Sign in to your account</h2>
          <p className="mt-2 text-muted-foreground">Welcome back to JustLaw</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">Email address</label>
            <input
              id="email"
              type="email"
              required
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">Password</label>
            <input
              id="password"
              type="password"
              required
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => navigate('/reset-password')}
              className="mt-2 text-primary hover:text-primary/90 text-sm underline"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !email || !password}
            className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md"
          >
            {loading ? 'Loading...' : 'Sign in'}
          </button>
        </form>

        <div className="text-center">
          <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />
        </div>

        {message && (
          <div className="text-center text-white font-bold"> {message}</div>
        )}

        {error && (
          <div className="text-center text-white font-bold"> {error}</div>
        )}

        <div className="text-center">
          <button type="button"
           onClick={() => navigate('/signup')}
           className="text-primary hover:text-primary/90">
            Don't have an account? Sign up
          </button>
        </div>
        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full rounded-md text-white"
          >
            Back to Home

            
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
