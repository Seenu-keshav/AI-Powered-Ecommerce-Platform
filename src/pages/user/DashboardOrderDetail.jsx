import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../services/api/client.js'
import ProductCard from '../../components/product/ProductCard.jsx'

export default function DashboardOrderDetail() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      const data = await api('order', `/orders/${orderId}?userId=demo-user`).catch(() => null)
      setOrder(data)
      setLoading(false)
    })()
  }, [orderId])

  if (loading) return <div className="p-4 text-gray-500">Loading order details...</div>
  if (!order) return <div className="p-4 text-red-500">Order not found.</div>

  return (
    <div className="space-y-6 p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold">Order #{order.id}</h2>
      <div className="text-gray-600">Status: <span className="font-medium">{order.status}</span></div>
      <div className="text-gray-600">Placed on: {new Date(order.createdAt).toLocaleString()}</div>
      <div className="text-gray-600">Total: <span className="font-medium">₹{order.total}</span></div>

      <h3 className="text-xl font-semibold mt-4">Products in this order</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {order.items?.map(item => (
          <ProductCard
            key={item.productId}
            id={item.productId}
            title={item.name}
            price={item.price}
            image={item.image}
          />
        )) || <div className="text-gray-500">No products found.</div>}
    </div>
    </div>
  )
}
