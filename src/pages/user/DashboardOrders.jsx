import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../services/api/client.js'

export default function DashboardOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()

  useEffect(() => {
    (async () => {
      setLoading(true)
      const data = await api('order', `/orders?userId=demo-user`).catch(() => [])
      setOrders(data || [])
      setLoading(false)
    })()
  }, [])

  if (loading) return <div className="p-4 text-gray-500">Loading orders...</div>
  if (!orders.length) return <div className="p-4 text-gray-500">No orders found.</div>

  return (
    <div className="p-4 max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>
      <div className="space-y-3">
        {orders.map(order => (
          <div
            key={order.id}
            onClick={() => nav(`/dashboard/orders/${order.id}`)}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium">Order #{order.id}</div>
                <div className="text-sm text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</div>
              </div>
              <div className="text-lg font-semibold text-indigo-600">₹{order.total}</div>
            </div>
            <div className="text-sm mt-2 text-gray-600">Status: {order.status}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
