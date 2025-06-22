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



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!username ||!email || !password) {
      setError('יש למלא שם מתמש מייל וסיסמה');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username,email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'שגיאה כללית בהרשמה');
      } else {
        setMessage('נרשמת בהצלחה!');
        setUsername('');
        setEmail('')
        setPassword('');

        setTimeout(() => {
         navigate('/');
        }, 2000); // 3000 מילישניות = 3 שניות
      
      }
    } catch (err) {
      setError('שגיאה בחיבור לשרת');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>הרשמה</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>שם משתמש:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
         <div style={{ marginBottom: '10px' }}>
          <label>מייל:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>סיסמה:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            // backgroundColor: loading ? '#ccc' : '#28a745',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
          }}
        >
          {loading ? 'טוען...' : 'הירשם'}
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
