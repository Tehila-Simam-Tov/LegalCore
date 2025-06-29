// src/components/ForgotPassword.tsx
import React, { useState } from 'react';
import axios from 'axios';

interface ForgotPasswordProps {
  onCodeSent: (email: string) => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onCodeSent }) => {
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/reset/request-reset', { email });
      
      setMessage(response.data.message || 'Verification code sent to your email.');
      setError('');
      onCodeSent(email); // Navigate to the next step

    } catch (err: any) {
      if (err.response) {
        setError(err.response.data.error || 'Failed to request password reset. Please try again.');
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

  return (
    // Outer div for the form container
    <div className="max-w-md w-full space-y-6 p-8 bg-background border border-border rounded-lg shadow-lg text-foreground">
      <h2 className="text-3xl font-bold text-center">Forgot Password</h2>
      <p className="mt-2 text-muted-foreground text-center">
        Please enter your email address below to receive a verification code.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g., example@domain.com"
            required
            className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-10 px-4 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-md disabled:bg-primary/50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Sending Request...' : 'Send Verification Code'}
        </button>
      </form>
      {message && <p className="text-center text-green-600 mt-4">✅ {message}</p>}
      {error && <p className="text-center text-red-600 mt-4">❌ {error}</p>}
    </div>
  );
};

export default ForgotPassword;