import React, { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { api } from '../../services/api/client.js';

export default function ChangePassword() {
  const [current, setCurrent] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpdate = async () => {
    if (!current || !newPass || !confirmPass) {
      setMessage('All fields are required.');
      return;
    }
    if (newPass !== confirmPass) {
      setMessage("New passwords don't match.");
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      // Example API call
      await api('auth', `/change-password`, {
        method: 'POST',
        body: JSON.stringify({ current, newPass }),
      });
      setMessage('Password updated successfully!');
      setCurrent('');
      setNewPass('');
      setConfirmPass('');
    } catch {
      setMessage('Failed to update password.');
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-2xl shadow-md space-y-4 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-900">Change Password</h2>

      {message && <div className="text-sm text-red-500">{message}</div>}

      <div className="space-y-3">
        <div className="relative">
          <input
            type={showPass ? 'text' : 'password'}
            className="border w-full rounded-xl p-3"
            placeholder="Current Password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-3 text-gray-400"
          >
            {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="relative">
          <input
            type={showPass ? 'text' : 'password'}
            className="border w-full rounded-xl p-3"
            placeholder="New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-3 text-gray-400"
          >
            {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="relative">
          <input
            type={showPass ? 'text' : 'password'}
            className="border w-full rounded-xl p-3"
            placeholder="Confirm New Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />
        </div>

        <button
          onClick={handleUpdate}
          className="w-full bg-blue-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading && <Loader2 className="animate-spin h-5 w-5" />}
          Update Password
        </button>
      </div>
    </div>
  );
}
