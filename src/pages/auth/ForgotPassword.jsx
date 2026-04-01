import React, { useState } from 'react';
import { Loader2, Mail } from 'lucide-react';
import { api } from '../../services/api/client.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = async () => {
    if (!email.trim()) {
      setMessage('Please enter your email.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      // Example API call
      await api('auth', '/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      setMessage('Reset link sent successfully! Check your email.');
      setEmail('');
    } catch {
      setMessage('Failed to send reset link. Try again.');
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-2xl shadow-md space-y-4 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Mail className="h-6 w-6 text-blue-500" /> Forgot Password
      </h2>

      {message && <div className="text-sm text-gray-600">{message}</div>}

      <div className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border w-full rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <button
          onClick={handleSend}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition"
        >
          {loading && <Loader2 className="animate-spin h-5 w-5" />}
          Send Reset Link
        </button>
      </div>
    </div>
  );
}
