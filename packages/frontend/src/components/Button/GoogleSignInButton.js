
import React, { useEffect, useRef } from 'react';

const GoogleSignInButton = ({ onLoginSuccess }) => {
    const googleButtonRef = useRef(null); // Ref כדי להתייחס לרכיב ה-DOM




   // הקטע הזה הוא כמו "שליח מיוחד" שמתחיל לפעול מיד אחרי שגוגל אישרה לך גישה. הוא לוקח את ה"אישור" מגוגל, רץ איתו לשרת שלך, והשרת שלך בודק את האישור הזה. אם הכל תקין, השרת נותן לך "תג זיהוי" משלו (JWT), והשליח שומר את התג הזה עבורך ב"ארנק" הדיגיטלי שלך (localStorage) וממשיך לספר לשאר האפליקציה שההתחברות עברה בהצלחה. אם יש בעיה, הוא מדווח על כך.
    useEffect(() => {
        // וודאי ש-google הוא זמין לאחר טעינת הסקריפט החיצוני של גוגל
        if (window.google) {
            // 1. הגדרת ה-callback פונקציה:
            // הפונקציה הזו תופעל כאשר משתמש מתחבר בהצלחה עם גוגל ומקבל ID Token.
            window.handleCredentialResponse = async (response) => {
                // response.credential מכיל את ה-ID Token שהגיע מגוגל
                const idToken = response.credential;
                console.log("Received ID Token from Google:", idToken);

                try {
                    // שלח את ה-ID Token לשרת ה-Backend שלך לאימות ולקבלת JWT.
                    // זהו שלב קריטי לאבטחה!
                    // וודא שה-URL תואם לפורט שה-Backend רץ עליו (בדוגמה זו: 3001)
                    const res = await fetch('http://localhost:3001/auth/google', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ token: idToken }),
                    });

                    const data = await res.json(); // המר את התגובה ל-JSON
                    console.log('Server response (Backend):', data);

                    if (data.success) {
                        // ההתחברות הצליחה! השרת אימת את ה-ID Token והנפיק JWT משלו.
                        // **** שמירת ה-JWT ופרטי המשתמש ב-localStorage ****
                        if (data.token) { // ודא שהשרת אכן החזיר טוקן
                            localStorage.setItem('jwtToken', data.token); // שמור את ה-JWT
                            console.log('JWT Token saved to localStorage.');

                            // שמירת פרטי משתמש בסיסיים שקיבלת מהשרת (מומלץ)
                            // זה מאפשר לאפליקציה להציג את שם המשתמש ותמונתו מבלי לבצע קריאות נוספות
                            // localStorage.setItem('userGoogleId', data.user.googleId);
                            localStorage.setItem('userId', data.user.id); // <--- זה השינוי!
                            localStorage.setItem('userEmail', data.user.email);
                            // localStorage.setItem('userName', data.user.name);
                            localStorage.setItem('userName', data.user.username);
                     
                        }

                        alert('Login successful! Welcome ' + data.user.username +"אם זה פעם ראשונה שלך כאן, הסיסא של היא המייל שלך ומומלץ מאד שתאפס את הסיסמא ותבחר לעצמך סיסמא מאובטחת יותר");
                        // הפניה לדף אחר לאחר התחברות מוצלחת
                        // השתמש ב-navigate של react-router-dom אם אתה משתמש בו
                        // לדוגמה: navigate('/dashboard');
                        // window.location.href = '/dashboard'; // דוגמה פשוטה להפניה (מרענן את הדף)



                        if (onLoginSuccess) {
                            onLoginSuccess(); // קורא/ת לפונקציה שהועברה מ-LoginPage
                        }





                    } else {
                        // ההתחברות נכשלה מסיבה כלשהי שהשרת דיווח עליה
                        console.error('Login failed (Server responded with error):', data.message);
                        alert('Login failed: ' + data.message);
                    }
                } catch (error) {
                    // שגיאה בתקשורת עם ה-Backend או שגיאת רשת
                    console.error('Error during Google login process (Frontend fetch):', error);
                    alert('An error occurred during login. Please try again.');
                }
            };

            // 2. אתחול ה-Google Sign-In API:
            // מפעיל את ספריית גוגל להתחברות
            window.google.accounts.id.initialize({
                client_id: "942278766033-h1531cin8bhufben94gkrivkvh4a08s9.apps.googleusercontent.com", // Client ID האמיתי שלך
                callback: window.handleCredentialResponse, // שם הפונקציה שנקראת לאחר ההתחברות
            });

            // 3. הצגת הכפתור:
            // מרנדר את כפתור ההתחברות של גוגל בתוך אלמנט ה-DOM שהוגדר
            window.google.accounts.id.renderButton(
                googleButtonRef.current, // האלמנט ב-DOM שבו הכפתור יוצג
                {
                    theme: "outline",     // עיצוב הכפתור
                    size: "large",      // גודל הכפתור
                    text: "continue_with", // טקסט על הכפתור ("sign_in_with", "continue_with")
                    shape: "rectangular", // צורת הכפתור
                    logo_alignment: "left" // יישור הלוגו
                }
            );

            // אם את רוצה להשתמש ב-One-tap prompt (חלון קופץ קטן להתחברות אוטומטית)
            // window.google.accounts.id.prompt(); 

        }
    }, [ onLoginSuccess]); // ה-useEffect ירוץ רק פעם אחת לאחר render ראשוני כדי לאתחל את Google API

    return (
        <div ref={googleButtonRef}></div> // זהו ה-div שבו גוגל תרנדר את הכפתור
    );
};

export default GoogleSignInButton;