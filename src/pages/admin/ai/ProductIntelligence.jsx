import React, { useState } from 'react'
import { api } from '../../../services/api/client.js'
import { Loader2, Image, RefreshCcw } from 'lucide-react'

export default function ProductIntelligence() {
  const [pid, setPid] = useState('prod-1')
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchSimilar = async () => {
    if (!pid.trim()) return
    setLoading(true)
    setSimilar([])
    try {
      const r = await api('ai', `/ai/vision/similar?productId=${encodeURIComponent(pid)}`, { method: 'POST' })
      // Assuming r is array of objects [{id,name,image,score}]
      setSimilar(r || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <Image className="h-6 w-6 text-blue-600" />
        <h1 className="text-2xl font-bold">Product Intelligence</h1>
      </div>
      <p className="text-gray-600">Analyze a product and discover visually similar items using AI.</p>

      {/* INPUT SECTION */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter Product ID..."
          value={pid}
          onChange={e => setPid(e.target.value)}
          className="flex-1 border rounded-xl p-2"
        />
        <button
          onClick={fetchSimilar}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading ? <Loader2 className="animate-spin h-4 w-4" /> : <RefreshCcw className="h-4 w-4" />}
          Analyze
        </button>
      </div>

      {/* RESULTS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading && Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="p-4 border rounded-xl bg-white animate-pulse space-y-2">
            <div className="h-32 bg-gray-200 rounded-lg"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}

        {!loading && similar.length === 0 && (
          <div className="text-gray-500 col-span-full text-center py-10">No similar products found.</div>
        )}

        {!loading && similar.map(product => (
          <div key={product.id} className="p-4 border rounded-xl bg-white shadow-sm hover:shadow-md transition">
            <img
              src={product.image || "https://via.placeholder.com/200"}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg mb-2"
            />
            <h3 className="font-semibold text-gray-900">{product.name}</h3>
            {product.score && (
              <p className="text-sm text-gray-600">Similarity: {product.score}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
