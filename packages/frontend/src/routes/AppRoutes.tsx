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
import ContributeFunding from "../pages/Contribute/ContributeFunding";
import ContributionSection from '../components/ContributionSection';
import RegisterPage from '../features/auth/RegisterPage'; // ייבוא רכיב רישום משתמשים
import MainForm from '../features/profile/MainForm'; // ייבוא רכיב הטופס הראשי של הפרופיל
import Footer from '../components/Footer';
import ComingSoon from '../components/ComingSoon'; // ייבוא רכיב ComingSoon אם יש צורך
import DynamicContributeFormPage from '../pages/Contribute/DynamicContributeFormPage';
import ContributeLanding from '../pages/Contribute/ContributeLanding';
import { KnowledgeHubPage } from '../components/KnowledgeHubPage';
import {AddArticlePage }   from '../components/AddArticlePage';
import { EditArticlePage } from '../components/EditArticlePage';
import  ArticlePage from '../components/ArticlePage'; // ייבוא רכיב עמוד המאמר

export default function AppRoutes() {
  return (
    <>
      <Header />
      <div className="pt-36"></div>
      <Routes>
        <Route path="/justicetech-map" element={<JusticeTechMapComponent />} />
        <Route path="/about" element={<AboutComponent />} />
        {/* <Route path="/contact" element={<LoginPage/>} /> */}
        <Route path="/treaty" element={<ATJTreaty />} />
        <Route path="/" element={<App />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordForm />} />
        <Route path="/logout" element={<Logout />} /> {/* 👈 הוספה */}
        <Route path="/contribute/funding" element={<ContributeFunding />} />
        <Route path="/signUp" element={<RegisterPage />} /> {/* 👈 הוספה */}
        <Route path='/stakeholders-directory' element={<MainForm />} />
        <Route path='/coming-soon' element={<ComingSoon />} />
        <Route path="/contribute" element={<ContributeLanding />} />
        <Route path="/contribute/:type" element={<DynamicContributeFormPage />} />
        <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
        <Route path="/add-article" element={<AddArticlePage />} />
        <Route path="/edit-article/:id" element={<EditArticlePage />} />
        <Route path="/article/:id" element={<ArticlePage />} />
      </Routes>
      <Footer />
    </>
  );
}