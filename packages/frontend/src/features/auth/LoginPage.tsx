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


// const navigate = useNavigate();

// //** */



// // פונקציה זו תופעל כאשר GoogleSignInButton מדווח על התחברות מוצלחת
//   const handleLoginSuccess = () => { // *** הוסף/הוסיפי פונקציה זו ***
//     console.log("Login successful! Navigating to home.");
//     navigate('/'); 
//   };





//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setMessage(null);
//     setError(null);

//     if (!email || !password) {
//       setError('יש למלא מייל וסיסמא');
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
//         setError(data.error || 'שגיאה בהתחברות');
//       } else {
//         setMessage('התחברת בהצלחה!');
//         setUsername('');
//         setEmail('');
//         setPassword('');
//         setTimeout(() => {
//          navigate('/');
//         }, 2000);

//         // אם השרת מחזיר טוקן, אפשר לשמור אותו פה:
//          localStorage.setItem('token', data.token);
//       }
//     } catch (err) {
//       setError('שגיאה בחיבור לשרת');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
//       <h2 style={{ textAlign: 'center' }}>התחברות</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: '10px' }}>
//           <label>מייל:</label>
//           <input
//             type="text"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//             autoComplete="username"
//           />
//         </div>
//         <div style={{ marginBottom: '10px' }}>
//           <label>סיסמה:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
//             autoComplete="current-password"
//           />
//            <button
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
//             שכחת סיסמה?
//           </button>

//         </div>
//         <button
//           type="submit"

//           disabled={loading}
//           style={{
//             width: '100%',
//             padding: '10px',
//             backgroundColor: loading ? '#ccc' : '#007bff',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: loading ? 'not-allowed' : 'pointer',
//             fontWeight: 'bold',
//           }}
//         >

//           {loading ? 'טוען...' : 'התחבר'}
//         </button>





//          {/* //*** */ }

//         {/* <div style={{ textAlign: 'center', padding: '50px' }}>
//          <h2>התחבר/י כדי להמשיך</h2>
//         <div style={{ margin: '30px auto', maxWidth: '300px' }}>
//          <GoogleSignInButton onLoginSuccess={handleLoginSuccess} /> 
//          </div>
//          {localStorage.getItem('jwtToken') && (
//         <p style={{ color: 'green', marginTop: '10px' }}>את/ה מחובר/ת כעת דרך גוגל.</p>
//         )}
//        </div>  */}




//          <div>
//        <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />

//        {localStorage.getItem('jwtToken') && (
//        <p style={{ color: 'green', marginTop: '10px' }}>
//          את/ה מחובר/ת כעת דרך גוגל.
//         </p>
//       )}
//     </div>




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

  // פונקציה זו תופעל כאשר GoogleSignInButton מדווח על התחברות מוצלחת
  const handleLoginSuccess = () => {
    console.log("Login successful! Navigating to home.");
    navigate('/');
  };


  //---מכאן שיננו----
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setMessage(null);
  //   setError(null);

  //   if (!email || !password) {
  //     setError('יש למלא מייל וסיסמא');
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     const response = await fetch('http://localhost:3001/api/users/login', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ email, password }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       setError(data.error || 'שגיאה בהתחברות');
  //     } else {
  //       setMessage('התחברת בהצלחה!');
  //       setUsername('');
  //       setEmail('');
  //       setPassword('');
  //       setTimeout(() => {
  //         navigate('/');
  //       }, 2000);

  //       // שמירת טוקן
  //       // localStorage.setItem('token', data.token);


  //       //localStorage.setItem('jwtToken', data.token);


  //       localStorage.setItem('jwtToken', data.token);

  //       // שמירת פרטי המשתמש (אם הגיעו מהשרת)
  //       if (data.user) {
  //         localStorage.setItem('user', JSON.stringify(data.user));
  //       }



  //     }
  //   } catch (err) {
  //     setError('שגיאה בחיבור לשרת');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!email || !password) {
      setError('יש למלא מייל וסיסמא');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://localhost:3001/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'שגיאה בהתחברות');
      } else {
        setMessage('התחברת בהצלחה!');
        setUsername('');
        setEmail('');
        setPassword('');

        // ✅ שמירת הטוקן
        localStorage.setItem('jwtToken', data.token);

        // // ✅ שמירת המשתמש
        // if (data.user) {
        //   localStorage.setItem('user', JSON.stringify(data.user));
        // }

        if (data.user) {
          localStorage.setItem('userId', data.user.id);
          localStorage.setItem('userName', data.user.username);
          localStorage.setItem('userEmail', data.user.email);
        }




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
    <div style={{
      maxWidth: '400px',
      margin: '40px auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px'
    }}>
      <h2 style={{ textAlign: 'center' }}>התחברות</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>מייל:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
            autoComplete="username"
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>סיסמה:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc'
            }}
            autoComplete="current-password"
          />

          <button
            type="button"
            onClick={() => navigate('/reset-password')}
            style={{
              marginTop: '8px',
              background: 'none',
              border: 'none',
              color: '#007bff',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '0.9em',
            }}
          >
            שכחת סיסמה?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: loading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
          }}
        >
          {loading ? 'טוען...' : 'התחבר'}
        </button>
      </form>

      {/* 👇 התחברות עם גוגל - מחוץ לטופס */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <GoogleSignInButton onLoginSuccess={handleLoginSuccess} />

        {localStorage.getItem('jwtToken') && (
          <p style={{ color: 'green', marginTop: '10px' }}>אתה מחובר כרגע לאתר😀😆👍😜</p>
        )}
      </div>

      {/* הודעות */}
      {message && (
        <div style={{
          marginTop: '15px',
          color: 'green',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          ✅ {message}
        </div>
      )}

      {error && (
        <div style={{
          marginTop: '15px',
          color: 'red',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          ❌ {error}
        </div>
      )}
    </div>
  );
}

export default LoginPage;
