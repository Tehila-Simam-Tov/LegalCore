import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ResetPasswordForm() {
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!username || !newPassword) {
      setError('יש למלא שם משתמש וסיסמה חדשה');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'שגיאה כללית באיפוס');
      } else {
        setMessage('הסיסמה אופסה בהצלחה!');
        setUsername('');
        setNewPassword('');
        setTimeout(() => {
          navigate('/');
        }, 2000);
      }
    } catch (err) {
      setError('שגיאה בחיבור לשרת');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>איפוס סיסמה</h2>
      <form onSubmit={handleReset}>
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
          <label>סיסמה חדשה:</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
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
          {loading ? 'טוען...' : 'אפס סיסמה'}
        </button>
      </form>

      {message && <div style={{ marginTop: '15px', color: 'green', textAlign: 'center' }}>✅ {message}</div>}
      {error && <div style={{ marginTop: '15px', color: 'red', textAlign: 'center' }}>❌ {error}</div>}
    </div>
  );
}

export default ResetPasswordForm;
