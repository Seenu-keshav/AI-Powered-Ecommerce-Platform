import React, { useEffect, useState } from 'react'
import { api } from '../../services/api/client.js'
import ProductCard from '../../components/product/ProductCard.jsx'

export default function DashboardWishlist() {
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    (async () => {
      setLoading(true)
      const data = await api('user', '/wishlist?userId=demo-user').catch(() => [])
      setWishlist(data || [])
      setLoading(false)
    })()
  }, [])

  const removeItem = async (id) => {
    const res = await api('user', `/wishlist/remove?userId=demo-user&productId=${id}`, { method: 'POST' }).catch(() => null)
    if (res?.success) {
      setWishlist(prev => prev.filter(p => p.id !== id))
      setMsg('Item removed successfully')
    } else {
      setMsg('Failed to remove item')
    }
  }

  if (loading) return <div className="p-4 text-gray-500">Loading wishlist...</div>

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Your Wishlist</h2>
      {msg && <div className="text-sm text-gray-700 mb-4">{msg}</div>}

      {wishlist.length === 0 ? (
        <div className="text-gray-500">Your wishlist is empty.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map(item => (
            <div key={item.id} className="relative">
              <ProductCard id={item.id} title={item.name} price={item.price} image={item.image} />
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-2 right-2 text-red-600 bg-white rounded-full p-1 shadow hover:bg-gray-100"
                title="Remove from wishlist"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
