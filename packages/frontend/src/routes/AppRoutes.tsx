import React from 'react';
import { Routes, Route } from 'react-router-dom';
import App from '../App';
import SignupForm from '../features/auth/RegisterPage';
import LoginForm from '../features/auth/LoginPage';
import { Menu } from '../components/menu/Menu'; // ייבוא התפריט
import ResetPasswordForm from '../features/auth/ResetPasswordPage';
import Logout from '../features/auth/LogoutPage'; // 👈 הוספה
import Header from '../components/Header'; // ייבוא הכותרת
import JusticeTechMapComponent from '../components/JusticeTechMapComponent'; // ייבוא רכיב המפה 
import AboutComponent from '../components/AboutComponent'; // ייבוא רכיב ה"אודות" אם יש צורך
import LoginPage from '../features/auth/LoginPage'; // ייבוא רכיב התחברות
import ContactForm from '../components/ContactForm'; // ייבוא רכיב יצירת קשר  
import ATJTreaty from '../pages/ATJTreaty'; // ייבוא רכיב אמנת ATJ אם יש צורך 
import { Contact } from 'lucide-react';
// import ContributeIdeas from '../pages/Contribute/ContributeIdeas';
// import ContributeTime from "../pages/Contribute/ContributeTime";
import ContributeFunding from "../pages/Contribute/ContributeFunding";

// import ContributeProblems from "../pages/Contribute/ContributeProblems";
// import ContributeConnections from "../pages/Contribute/ContributeConnections";
// import ContributionSection from '../components/ContributionSection';
// import EmailContactForm from "../components/EmailContactForm"; // ייבוא רכיב יצירת קשר בדוא"ל
import DynamicFormPage from "../pages/DynamicFormPage"; // ייבוא רכיב דינמי לתרומות

// import ContributeProblems from "../pages/Contribute/ContributeProblems";
// import ContributeConnections from "../pages/Contribute/ContributeConnections";
// import ContributionSection from '../components/ContributionSection';
// import EmailContactForm from "../components/EmailContactForm"; // ייבוא רכיב יצירת קשר בדוא"ל
import RegisterPage from '../features/auth/RegisterPage'; // ייבוא רכיב רישום משתמשים



export default function AppRoutes() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/justicetech-map" element={<JusticeTechMapComponent/>} />
        <Route path="/about" element={<AboutComponent/>} />
        {/* <Route path="/contact" element={<LoginPage/>} /> */}
        <Route path="/treaty" element={<ATJTreaty/>} />
        <Route path="/" element={<App />} />

        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/reset-password" element={<ResetPasswordForm />} />
        <Route path="/logout" element={<Logout />} /> {/* 👈 הוספה */}
        <Route path="/signUp" element={<RegisterPage />} /> {/* 👈 הוספה */}
        {/* <Route path="/contribute/ideas" element={<ContributeIdeas />} />
        <Route path="/contribute/time" element={<ContributeTime />} /> */}
        <Route path="/contribute/funding" element={<ContributeFunding />} />
        {/* <Route path="/contribute/problems" element={<ContributeProblems />} />
        <Route path="/contribute/connections" element={<ContributeConnections />} /> */}
        {/* <Route path="/contact" element={<EmailContactForm />} /> */}
        <Route path="/contribute/:type" element={<DynamicFormPage />} />
        <Route path="/Form/:type" element={<DynamicFormPage />} />

      </Routes>
    </>
  );
}