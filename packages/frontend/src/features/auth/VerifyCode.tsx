
// src/components/VerifyCode.tsx
import React, { useState } from 'react';
import axios from 'axios';

interface VerifyCodeProps {
  email: string;
  onCodeVerified: () => void;
  onResendCode: (email: string) => void;
  onBackToForgot: () => void;
}

const VerifyCode: React.FC<VerifyCodeProps> = ({ email, onCodeVerified, onResendCode, onBackToForgot }) => {
  const [code, setCode] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [resendLoading, setResendLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/reset/verify-code', { email, code });

      setMessage(response.data.message || 'Code verified successfully!');
      setError('');
      onCodeVerified(); // Navigate to the next step

    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.error || 'Failed to verify code. Please try again.');
      } else if (err.request) {
        setError('Could not connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred.');
      }
      setMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setResendLoading(true);
    setMessage('');
    setError('');
    try {
      await axios.post('http://localhost:3001/api/reset/request-reset', { email });
      setMessage('New verification code sent to your email.');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to resend code. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    // Outer div for the form container
    <div className="max-w-md w-full space-y-6 p-8 bg-background border border-border rounded-lg shadow-lg text-foreground">
      <h2 className="text-3xl font-bold text-center">Verify Code</h2>
      <p className="mt-2 text-muted-foreground text-center">
        A verification code has been sent to **{email}**. Please enter it below.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="code" className="block text-sm font-medium mb-2">Verification Code:</label>
          <input
            type="text"
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g., 123456"
            required
            className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || code.length === 0}
          className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Verifying...' : 'Verify Code'}
        </button>
      </form>

      <div className="flex justify-between items-center mt-4">
        <button
          type="button"
          onClick={handleResendCode}
          disabled={resendLoading}
          className="text-primary hover:text-primary/90 text-sm underline disabled:text-primary/50 disabled:cursor-not-allowed"
        >
          {resendLoading ? 'Sending...' : 'Resend Code'}
        </button>
        <button
          type="button"
          onClick={onBackToForgot}
          className="text-muted-foreground hover:text-foreground text-sm underline"
        >
          Back to Forgot Password
        </button>
      </div>

      {message && <p className="text-center text-green-600 mt-4">✅ {message}</p>}
      {error && <p className="text-center text-red-600 mt-4">❌ {error}</p>}
    </div>
  );
};

export default VerifyCode;