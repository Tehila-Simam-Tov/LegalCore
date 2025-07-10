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


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Regex for strong password: at least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper function for detailed password strength error messages
  const getPasswordStrengthError = (pwd: string): string => {
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/(?=.*[a-z])/.test(pwd)) {
      return 'Password must include at least one lowercase letter.';
    }
    if (!/(?=.*[A-Z])/.test(pwd)) {
      return 'Password must include at least one uppercase letter.';
    }
    if (!/(?=.*\d)/.test(pwd)) {
      return 'Password must include at least one number.';
    }
    if (!/(?=.*[!@#$%^&*()_+])/.test(pwd)) {
      return 'Password must include at least one special character (!@#$%^&*()_+).';
    }
    return ''; // No error
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // Check if all fields are filled
    if (!username || !email || !password) {
      setError('Please fill in username, email, and password.');
      return;
    }

    // Validate email format
    if (!emailRegex.test(email)) {
      setError('Invalid email address');
      return;
    }

    // Validate password strength using the helper function
    const passwordStrengthError = getPasswordStrengthError(password);
    if (passwordStrengthError) {
      setError(passwordStrengthError);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'General registration error');
      } else {
        setMessage('Registration successful!');
        setUsername('');
        setEmail('');
        setPassword('');

        // שמירת שם המשתמש והמייל ב-localStorage
        localStorage.setItem('userName', username);
        localStorage.setItem('userEmail', email);
        // הוסרה השורה של window.location.href = '/';

      }
    } catch (err) {
      setError('Server connection error');
    } finally {
      setLoading(false);
    }
  };

  // Determine if the form is valid to enable the button (beyond just filled fields)
  // This now includes the full password regex validation
  const isFormValid = username && emailRegex.test(email) && passwordRegex.test(password);

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>Register</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {/* Password Requirements Hint */}
          {/* This hint is added to guide the user about the new password rules */}
          <p style={{ fontSize: '12px', color: '#555', marginTop: '5px' }}>
            Password must be at least 8 characters, with uppercase, lowercase, number, and special character.
          </p>
        </div>

        <button
          type="submit"
          disabled={loading || !isFormValid}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: !isFormValid ? '#ccc' : (loading ? '#aaa' : '#007bff'),
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: !isFormValid || loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
          }}
        >
          {loading ? 'Loading...' : 'Register'}
        </button>

      </form>

      {message && (
        <div style={{ marginTop: '15px', color: 'green', fontWeight: 'bold', textAlign: 'center' }}>
          ✅ {message}
        </div>
      )}

      {error && (
        <div style={{ marginTop: '15px', color: 'red', fontWeight: 'bold', textAlign: 'center' }}>
          ❌ {error}
        </div>
      )}
    </div>
  );
}

export default RegisterPage;