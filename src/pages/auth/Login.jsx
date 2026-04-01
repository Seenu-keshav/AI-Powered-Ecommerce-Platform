import React, { useState } from 'react';
import { User, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { api } from '../../services/api/client.js';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Please fill in both fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // API login
      const res = await api('auth', '/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      if (res.success) {
        // Optionally use your useAuth login method
        if (login) await login(email);

        // Navigate to dashboard/account
        navigate('/dashboard', { replace: true });
      } else {
        setError(res.message || 'Invalid credentials.');
      }
    } catch {
      setError('Login failed. Try again.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-6 rounded-2xl shadow-md max-w-md w-full space-y-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900 text-center">Login to Your Account</h2>

        {error && <div className="text-red-500 text-sm text-center">{error}</div>}

        <div className="space-y-4">
          <div className="flex items-center gap-3 border rounded-xl p-2">
            <User className="text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full outline-none"
            />
          </div>

          <div className="flex items-center gap-3 border rounded-xl p-2">
            <Lock className="text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full outline-none"
            />
          </div>

          <div className="text-right text-sm">
            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition"
          >
            {loading && <Loader2 className="animate-spin h-5 w-5" />}
            Login
          </button>
        </div>

        <div className="text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
