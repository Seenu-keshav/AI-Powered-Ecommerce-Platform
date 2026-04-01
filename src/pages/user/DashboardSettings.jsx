import React, { useState, useEffect } from 'react'
import { api } from '../../services/api/client.js'

export default function DashboardSettings() {
  const [profile, setProfile] = useState({ name: '', email: '' })
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    (async () => {
      setLoading(true)
      const data = await api('user', '/profile?userId=demo-user').catch(() => null)
      if (data) setProfile({ name: data.name || '', email: data.email || '' })
      setLoading(false)
    })()
  }, [])

  const handleSave = async () => {
    const res = await api('user', `/profile/update?userId=demo-user&name=${encodeURIComponent(profile.name)}&email=${encodeURIComponent(profile.email)}`, { method: 'POST' }).catch(() => null)
    if (res?.success) setMsg('Profile updated successfully!')
    else setMsg('Update failed, try again.')
  }

  if (loading) return <div className="p-4 text-gray-500">Loading profile...</div>

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Profile Settings</h2>
      
      <div className="space-y-3">
        <input
          type="text"
          className="border p-2 w-full rounded"
          placeholder="Name"
          value={profile.name}
          onChange={e => setProfile({ ...profile, name: e.target.value })}
        />
        <input
          type="email"
          className="border p-2 w-full rounded"
          placeholder="Email"
          value={profile.email}
          onChange={e => setProfile({ ...profile, email: e.target.value })}
        />
      </div>

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Save Changes
      </button>

      {msg && <div className="text-sm text-gray-700">{msg}</div>}
    </div>
  )
}
