
// AppRoutes.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from '../App';
import SignupForm from './SignupForm';
import LoginForm from './LoginForm';
import { Menu } from './menu'; // ייבוא התפריט
import ResetPasswordForm from './ResetPasswordForm';

export default function AppRoutes() {
  return (
    <>
      <Menu />  
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signup" element={<SignupForm/>} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/reset-password" element={<ResetPasswordForm />} /> 
      </Routes>
    </>
  );
}
