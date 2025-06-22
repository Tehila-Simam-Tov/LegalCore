
// AppRoutes.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from '../App';
import SignupForm from '../features/auth/RegisterPage';
import LoginForm from '../features/auth/LoginPage';
import { Menu } from '../components/menu/Menu'; // ייבוא התפריט
import ResetPasswordForm from '../features/auth/ResetPasswordPage';
import Logout from '../features/auth/LogoutPage'; // 👈 הוספה

export default function AppRoutes() {
  return (
    <>
      <Menu />  
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signup" element={<SignupForm/>} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/reset-password" element={<ResetPasswordForm />} /> 
       <Route path="/logout" element={<Logout />} /> {/* 👈 הוספה */}
      </Routes>
    </>
  );
}
