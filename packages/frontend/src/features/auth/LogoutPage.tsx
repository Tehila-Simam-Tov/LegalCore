import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // ניקוי כל הנתונים מה-localStorage
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');

    // הפניה חזרה לדף התחברות
    navigate('/login');
  }, [navigate]);

  return null; // אין צורך ברנדר, הכל קורה אוטומטית
};

export default Logout;
