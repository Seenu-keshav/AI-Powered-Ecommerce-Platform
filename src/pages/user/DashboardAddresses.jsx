import React, { useState, useEffect } from 'react'
import { api } from '../../services/api/client.js'

export default function DashboardAddress() {
  const [addresses, setAddresses] = useState([])
  const [newAddress, setNewAddress] = useState({ line1: '', city: '', zip: '' })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    (async () => {
      const data = await api('user', '/user/addresses?userId=demo-user')
      setAddresses(data || [])
    })()
  }, [])

  const addAddress = async () => {
    if (!newAddress.line1 || !newAddress.city || !newAddress.zip) {
      setMsg('All fields are required')
      return
    }
    const res = await api('user', `/user/address/add?userId=demo-user&line1=${encodeURIComponent(newAddress.line1)}&city=${encodeURIComponent(newAddress.city)}&zip=${encodeURIComponent(newAddress.zip)}`, { method: 'POST' })
    if (res?.id) {
      setAddresses(prev => [...prev, res])
      setNewAddress({ line1: '', city: '', zip: '' })
      setMsg('Address added successfully!')
    } else {
      setMsg('Failed to add address')
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">My Addresses</h2>

      {addresses.length === 0 && <div className="text-gray-500">No saved addresses.</div>}
      {addresses.map(addr => (
        <div key={addr.id} className="border p-3 rounded-lg">
          <div>{addr.line1}</div>
          <div>{addr.city} - {addr.zip}</div>
        </div>
      ))}

      <div className="border p-4 rounded-lg space-y-2">
        <h3 className="font-semibold">Add New Address</h3>
        <input className="border p-2 w-full rounded" placeholder="Street" value={newAddress.line1} onChange={e => setNewAddress(prev => ({ ...prev, line1: e.target.value }))} />
        <input className="border p-2 w-full rounded" placeholder="City" value={newAddress.city} onChange={e => setNewAddress(prev => ({ ...prev, city: e.target.value }))} />
        <input className="border p-2 w-full rounded" placeholder="ZIP" value={newAddress.zip} onChange={e => setNewAddress(prev => ({ ...prev, zip: e.target.value }))} />
        <button onClick={addAddress} className="px-4 py-2 bg-blue-600 text-white rounded">Add Address</button>
        {msg && <div className="text-sm text-gray-600">{msg}</div>}
      </div>
    </div>
  )
}
