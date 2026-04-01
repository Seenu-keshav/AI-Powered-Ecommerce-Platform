import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../services/api/client.js'
import { Loader2, CheckCircle } from 'lucide-react'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [addingToCart, setAddingToCart] = useState(false)
  const [cartMsg, setCartMsg] = useState(null)

  useEffect(() => {
    (async () => {
      try {
        const data = await api('product', `/products/${encodeURIComponent(id)}`)
        setProduct(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    })()
  }, [id])

  const handleAddToCart = async () => {
    if (!product) return
    setAddingToCart(true)
    setCartMsg(null)
    try {
      await api('order', `/cart?userId=demo-user&productId=${encodeURIComponent(id)}&qty=1&price=${encodeURIComponent(product.price)}`, { method: 'POST' })
      setCartMsg({ type: 'success', text: 'Added to cart!' })
    } catch {
      setCartMsg({ type: 'error', text: 'Failed to add to cart.' })
    } finally {
      setAddingToCart(false)
    }
  }

  if (loading) return (
    <div className="p-4 max-w-3xl mx-auto text-center">
      <Loader2 className="animate-spin w-6 h-6 mx-auto text-gray-500" />
      <p className="mt-2 text-gray-500">Loading product...</p>
    </div>
  )

  if (!product) return (
    <div className="p-4 max-w-3xl mx-auto text-center text-red-500">
      Product not found.
    </div>
  )

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} className="w-full md:w-1/2 h-auto object-cover rounded-xl shadow" />
        <div className="flex-1 space-y-3">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-700">{product.description || 'No description available.'}</p>
          <div className="text-blue-600 text-xl font-semibold">₹{product.price}</div>

          <button
            onClick={handleAddToCart}
            disabled={addingToCart}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
          >
            {addingToCart ? <Loader2 className="animate-spin w-4 h-4" /> : 'Add to Cart'}
          </button>

          {cartMsg && (
            <div className={`flex items-center gap-2 mt-2 text-sm font-medium ${cartMsg.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
              {cartMsg.type === 'success' && <CheckCircle className="w-4 h-4" />}
              {cartMsg.text}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mt-3">
            {(product.tags || []).map(tag => (
              <span key={tag} className="px-2 py-1 rounded bg-gray-100 text-gray-700 text-xs capitalize">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
