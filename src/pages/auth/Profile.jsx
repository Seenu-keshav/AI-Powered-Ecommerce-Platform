import React, { useEffect, useState } from 'react'
import { api } from '../../services/api/client.js'
import { User, Mail, Phone, MapPin, Edit3 } from 'lucide-react'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const u = await api('user', '/user/profile?userId=demo-user')
        setUser(u)
      } catch {
        setUser({ name: 'Demo User', email: 'demo@example.com' })
      }
      setLoading(false)
    })()
  }, [])

  if (loading) {
    return (
      <div className="p-4 max-w-md mx-auto space-y-3">
        <div className="animate-pulse bg-gray-200 h-6 w-1/2 rounded"></div>
        <div className="animate-pulse bg-gray-200 h-4 w-3/4 rounded"></div>
        <div className="animate-pulse bg-gray-200 h-4 w-2/3 rounded"></div>
      </div>
    )
  }

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-600 text-sm">{user?.email}</p>
          </div>
        </div>
        <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
          <Edit3 className="h-4 w-4" /> Edit
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border space-y-2">
        <div className="flex items-center gap-2 text-gray-700">
          <Mail className="h-4 w-4 text-blue-600" />
          <span>{user?.email}</span>
        </div>
        {user?.phone && (
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="h-4 w-4 text-blue-600" />
            <span>{user.phone}</span>
          </div>
        )}
        {user?.address && (
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin className="h-4 w-4 text-blue-600" />
            <span>{user.address}</span>
          </div>
        )}
      </div>
    </div>
  )
}
