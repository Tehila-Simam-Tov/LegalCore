import React, { useState, useEffect } from 'react';
// import Header from './components/Header';
import './App.css';
import Home from './pages/Home';
// import { createClient } from '@supabase/supabase-js'; // הוסיפי שורה זו

// const supabase = createClient(
//   process.env.REACT_APP_SUPABASE_URL!,
//   process.env.REACT_APP_SUPABASE_ANON_KEY!
// );
// import UpdateProfileForm from './services/updateProfile'
// import DeleteProfileForm from './services/deleteProfile'
// import UserList from './components/UserList';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('jwtToken');
      setIsLoggedIn(!!token);
      console.log(isLoggedIn)
    };
    checkAuth();
    window.addEventListener('storage', checkAuth);
    const interval = setInterval(checkAuth, 500);
    return () => {
      window.removeEventListener('storage', checkAuth);
      clearInterval(interval);
    };
  }, [setIsLoggedIn]);
   
  return (
    <div className="App">
      <Home />
    </div>
   
  );
}
export default App;

