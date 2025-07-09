import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GoogleSignInButton from '../../components/Button/GoogleSignInButton';
import DoneIcon from '@mui/icons-material/Done';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [blockedFor, setBlockedFor] = useState<number | null>(null); // שניות עד סיום חסימה
  const [blockedEmail, setBlockedEmail] = useState<string | null>(null); // מייל חסום להצגת טיימר
  const [attemptsLeft, setAttemptsLeft] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const navigate = useNavigate();

  // איפוס טיימר/הודעות כשמשנים מייל
  useEffect(() => {
    setBlockedFor(null);
    setBlockedEmail(null);
    setError(null);
    setAttemptsLeft(null);
  }, [email]);

  // טיימר חסימה מתעדכן רק אם יש blockedFor
  useEffect(() => {
    if (blockedFor && blockedFor > 0) {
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

  // פורמט mm:ss
  const formatTime = (seconds: number) => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const handleLoginSuccess = () => {
    console.log("Login successful! Navigating to home.");
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setAttemptsLeft(null);
    // לא מאפסים blockedFor/blockedEmail כאן כדי להציג טיימר אחרי ניסיון חסום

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
        // טיפול בכל המצבים מהשרת
        if (data.blockedFor) {
          setBlockedFor(data.blockedFor);
          setBlockedEmail(email); // נשמור את המייל החסום
          setError(
            data.error + (data.blockedFor > 0 ? `\nPlease try again in ${formatTime(data.blockedFor)} (mm:ss)` : '')
          );
        } else {
          setError(data.error || 'An unknown error occurred during login.');
        }
        setAttemptsLeft(data.attemptsLeft ?? null);
      } else {
        setMessage('Successfully logged in');
        setUsername('');
        setEmail('');
        setPassword('');
        setBlockedFor(null);
        setBlockedEmail(null);
        setAttemptsLeft(null);
        localStorage.setItem('jwtToken', data.token);
        if (data.user) {
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userName', data.user.username);
          localStorage.setItem('userEmail', data.user.email);
        }
        window.location.href = '/';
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
              <img src="/company_logo.png" alt="JustLaw Logo" className="w-full h-full object-contain brightness-0 invert" />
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
            // הכפתור תמיד פעיל, לא חוסמים אותו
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
          <div className="text-center font-bold" style={{ color: 'white', marginTop: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <DoneIcon style={{ color: 'white', fontSize: 28, verticalAlign: 'middle' }} />
            {message}
          </div>
        )}
        {error && (
          <div
            className="text-center font-bold"
            style={
              error === 'Server connection error' || error === 'Server error. Please try again later.'
                ? { color: 'red', marginTop: '15px', whiteSpace: 'pre-line' }
                : { color: 'white', marginTop: '15px', whiteSpace: 'pre-line' }
            }
          >
            {error}
          </div>
        )}
        {/* טיימר חסימה מוצג רק אם יש blockedFor, המייל תואם, ונותרו שניות */}
        <div className="text-center">
          <button type="button" onClick={() => navigate('/signup')} className="text-primary hover:text-primary/90">
            Don't have an account? Sign up
          </button>
        </div>
        <div className="text-center">
          <button type="button" onClick={() => navigate('/')} className="border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full rounded-md text-white">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
