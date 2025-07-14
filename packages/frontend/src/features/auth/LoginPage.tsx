
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleSignInButton from '../../components/Button/GoogleSignInButton';
import DoneIcon from '@mui/icons-material/Done';

function LoginPage() {
  const [username, setUsername] = useState(''); // Not currently in use
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null); // Success message
  const [error, setError] = useState<string | null>(null); // Error message
  const [loading, setLoading] = useState(false); // Is loading
  const [blockedFor, setBlockedFor] = useState<number | null>(null); // Seconds until block ends
  const [blockedEmail, setBlockedEmail] = useState<string | null>(null); // Blocked email for timer display
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null); // Number of attempts left
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const navigate = useNavigate();

  // Reset timer/messages when email changes
  useEffect(() => {
    setBlockedFor(null);
    setBlockedEmail(null);
    setError(null);
    setAttemptsLeft(null);
  }, [email]);

  // Block timer updates only if blockedFor exists
  useEffect(() => {
    if (blockedFor && blockedFor > 0) {
      if (timerRef.current) clearInterval(timerRef.current); // Clear previous timer
      timerRef.current = setInterval(() => {
        setBlockedFor((prev) => (prev && prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    } else if (blockedFor === 0) {
      setError(null);
      setBlockedFor(null);
      setBlockedEmail(null);
      setAttemptsLeft(null);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [blockedFor]);

  // Format mm:ss
  const formatTime = (seconds: number) => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const handleLoginSuccess = () => {
    console.log("Login successful! Navigating to home.");
    navigate('/'); // Navigate to home page after successful login
  };

  // Submit form to server
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setAttemptsLeft(null);
    // Don't reset blockedFor/blockedEmail here to show timer after a blocked attempt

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
        // Handle all server statuses
        if (data.blockedFor) {
          setBlockedFor(data.blockedFor);
          setBlockedEmail(email); // Save the blocked email
          setError(
            data.error + (data.blockedFor > 0 ? `\nPlease try again in ${formatTime(data.blockedFor)} (mm:ss)` : '')
          );
        } else {
          // Handle specific server errors
          if (response.status === 401) setError('Incorrect email or password.');
          else if (response.status === 403 && data?.error === 'AccountBlocked') setError('Your account is blocked. Please contact the administrator.');
          else if (response.status === 403 && data?.error === 'TokenExpired') setError('Your session has expired. Please log in again.');
          else if (response.status >= 500) setError('Server error. Please try again later.');
          else setError(data.error || 'An unknown error occurred during login.');
        }
        setAttemptsLeft(data.attemptsLeft ?? null);
      } else {
        // Successful login
        setMessage('Successfully logged in!');
        setUsername('');
        setEmail('');
        setPassword('');
        setBlockedFor(null);
        setBlockedEmail(null);
        setAttemptsLeft(null);

        // Save user data to localStorage
        localStorage.setItem('jwtToken', data.token);
        if (data.user) {
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userName', data.user.username);
          localStorage.setItem('userEmail', data.user.email);
        }

        setTimeout(() => navigate('/'), 2000); // Navigate home after a short delay
      }
    } catch (err) {
      setError('Server connection error. Please ensure the server is running.'); // Communication error
    } finally {
      setLoading(false); // End loading
    }
  };

  return (
    // Responsive page structure
    <div className="min-h-screen flex flex-col items-center bg-background px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-8 sm:pb-12">
      <div className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-screen-md 2xl:max-w-screen-lg space-y-6 sm:space-y-8 p-6 sm:p-8 md:p-10 rounded-lg shadow-xl bg-card text-card-foreground">

        {/* Logo and title */}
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

        {/* Login form */}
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
            <button
              type="button"
              onClick={() => navigate('/reset-password')} // Navigate to reset password page
              className="mt-1 sm:mt-2 text-primary hover:text-primary/90 text-xs sm:text-sm underline"
            >
              Forgot password?
            </button>
          </div>


          {/* Sign in button */}
          <button
            type="submit"
            disabled={loading || !email || !password || (blockedFor !== null && blockedFor > 0 && blockedEmail === email)}
            className="w-full h-9 sm:h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors duration-200 text-base sm:text-lg"
          >
            {loading ? 'Loading...' : 'Sign in'}
          </button>
        </form>

        {/* Google Sign-In */}
        <div className="text-center">
          <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />
        </div>

        {/* Success or error messages */}
        {message && (
          <div className="text-center font-bold text-sm sm:text-base" style={{ color: 'white', marginTop: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <DoneIcon style={{ color: 'white', fontSize: 28, verticalAlign: 'middle' }} />
            {message}
          </div>
        )}
        {error && (
          <div
            className="text-center font-bold text-sm sm:text-base"
            style={
              error && (error.includes('Server connection error') || error.includes('Server error'))
                ? { color: 'red', marginTop: '15px', whiteSpace: 'pre-line' }
                : { color: 'white', marginTop: '15px', whiteSpace: 'pre-line' }
            }
          >
            {error}
            {blockedFor && blockedEmail === email && blockedFor > 0 && (
              <p className="mt-2 text-sm sm:text-base">Account is blocked, please try again in {formatTime(blockedFor)}</p>
            )}
            {attemptsLeft !== null && attemptsLeft > 0 && (
              <p className="mt-2 text-sm sm:text-base">You have {attemptsLeft} attempts left before your account is locked.</p>
            )}
          </div>
        )}

        {/* Sign up link */}
        <div className="text-center text-sm sm:text-base">
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className="text-primary hover:text-primary/90"
          >
            Don't have an account? Sign up
          </button>
        </div>

        {/* Back to Home button */}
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