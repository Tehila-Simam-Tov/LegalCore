// src/components/ResetPasswordPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword';
import VerifyCode from './VerifyCode';
import SetNewPassword from './SetNewPassword';

type ResetPasswordStep = 'request' | 'verifyCode' | 'setNewPassword' | 'success';

function ResetPasswordPage() {
  const [currentStep, setCurrentStep] = useState<ResetPasswordStep>('request');
  const [emailForReset, setEmailForReset] = useState<string>('');

  const navigate = useNavigate();

  const handleCodeSent = (email: string) => {
    setEmailForReset(email);
    setCurrentStep('verifyCode');
  };

  const handleCodeVerified = () => {
    setCurrentStep('setNewPassword');
  };

  const handlePasswordReset = () => {
    setCurrentStep('success');
  };

  return (
    // Outer div for the entire page background and centering
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md w-full">
        {/* Company Logo and Name - Copied from LoginPage */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src="/company_logo.png" // Ensure this path is correct, or use the original if you prefer
                alt="JustLaw Logo"
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-xl font-bold text-primary">JustLaw</span>
          </div>
        </div>

        {currentStep === 'request' && (
          <ForgotPassword onCodeSent={handleCodeSent} />
        )}

        {currentStep === 'verifyCode' && (
          <VerifyCode
            email={emailForReset}
            onCodeVerified={handleCodeVerified}
            onResendCode={handleCodeSent}
            onBackToForgot={() => setCurrentStep('request')}
          />
        )}

        {currentStep === 'setNewPassword' && (
          <SetNewPassword
            email={emailForReset}
            onPasswordReset={handlePasswordReset}
          />
        )}

        {currentStep === 'success' && (
          <div className="text-center p-8 bg-background border border-border rounded-lg shadow-lg text-foreground space-y-6">
            <h2 className="text-3xl font-bold text-center text-green-500">Password Reset Successful!</h2>
            <p className="mt-2 text-muted-foreground text-center">Your password has been successfully reset. You can now log in with your new password.</p>
            <button
              onClick={() => navigate('/login')}
              className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md transition-colors"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPasswordPage;