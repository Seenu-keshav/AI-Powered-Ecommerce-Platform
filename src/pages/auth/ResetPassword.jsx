import React, { useState } from 'react'
import { Loader2, CheckCircle, XCircle } from 'lucide-react'
import { api } from '../../services/api/client.js'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)

  const handleReset = async () => {
    if (!password) return setMsg({ type: 'error', text: 'Password cannot be empty.' })
    setLoading(true)
    try {
      const r = await api('user', `/auth/reset-password?password=${encodeURIComponent(password)}`, { method: 'POST' })
      if (r?.success) {
        setMsg({ type: 'success', text: 'Password reset successfully!' })
        setPassword('')
      } else {
        setMsg({ type: 'error', text: 'Reset failed. Try again.' })
      }
    } catch {
      setMsg({ type: 'error', text: 'Network error. Try again.' })
    }
    setLoading(false)
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-md space-y-4 animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
        <input
          className="border p-2 w-full rounded-lg"
          type="password"
          placeholder="New Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2"
          onClick={handleReset}
          disabled={loading}
        >
          {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Reset'}
        </button>

        {msg && (
          <div className={`flex items-center gap-2 text-sm font-medium ${msg.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
            {msg.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {msg.text}
          </div>
        )}
      </div>
    </div>
  )
}
