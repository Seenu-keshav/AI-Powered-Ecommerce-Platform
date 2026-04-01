import React, { useState } from 'react'
import { api } from '../../services/api/client.js'
import { Loader2, CheckCircle, XCircle } from 'lucide-react'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)

  const handleRegister = async () => {
    if (!name || !email || !password) return setMsg({ type: 'error', text: 'All fields are required.' })
    setLoading(true)
    try {
      const r = await api(
        'user',
        `/auth/register?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
        { method: 'POST' }
      )
      if (r?.id) {
        setMsg({ type: 'success', text: 'Registered successfully!' })
        setName('')
        setEmail('')
        setPassword('')
      } else {
        setMsg({ type: 'error', text: 'Registration failed. Try again.' })
      }
    } catch {
      setMsg({ type: 'error', text: 'Network error. Try again.' })
    }
    setLoading(false)
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-md space-y-4 animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900">Register</h2>
        <input
          className="border p-2 w-full rounded-lg"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border p-2 w-full rounded-lg"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          className="border p-2 w-full rounded-lg"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2"
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Register'}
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
