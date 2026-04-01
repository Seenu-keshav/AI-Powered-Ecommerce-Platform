import React, { useState } from 'react';
import { api } from '../../services/api/client.js';
import ProductCard from '../../components/product/ProductCard.jsx';
import SkeletonCard from '../../components/common/SkeletonCard';

export default function VisualSearch() {
  const [productId, setProductId] = useState('demo-product');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const findSimilar = async () => {
    if (!productId.trim()) return;
    try {
      setLoading(true);
      const r = await api('ai', `/ai/vision/similar?productId=${encodeURIComponent(productId)}`, { method: 'POST' });
      const ids = r || [];
      const list = ids.length
        ? await api('product', `/products/byIds?ids=${ids.map(encodeURIComponent).join(',')}`)
        : [];
      setItems(list || []);
    } catch (err) {
      console.error(err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      {/* Input & Button */}
      <div className="flex gap-2 flex-col sm:flex-row">
        <input
          value={productId}
          onChange={e => setProductId(e.target.value)}
          className="border rounded-xl p-2 flex-1"
          placeholder="Product ID or query"
        />
        <button
          onClick={findSimilar}
          className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Find Similar
        </button>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((x) => (
            <div key={x.id} className="relative group">
              {/* Optional AI similarity badge */}
              <div className="absolute top-2 left-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full z-10">
                Similar
              </div>
              <ProductCard id={x.id} title={x.name} price={x.price} image={x.imageUrl} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500">No similar products found.</div>
      )}
    </div>
  );
}