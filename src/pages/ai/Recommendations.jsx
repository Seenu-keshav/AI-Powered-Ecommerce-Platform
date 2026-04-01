import React, { useEffect, useState } from 'react';
import { api } from '../../services/api/client.js';
import ProductCard from '../../components/product/ProductCard.jsx';
import SkeletonCard from '../../components/common/SkeletonCard';

export default function Recommendations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const ids = await api('ai', '/ai/recommendations?userId=demo-user', { method: 'POST' });
        const list =
          ids && ids.length
            ? await api('product', `/products/byIds?ids=${ids.map(encodeURIComponent).join(',')}`)
            : [];
        setItems(list || []);
      } catch (err) {
        console.error(err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="p-4 text-center text-gray-500">
        No recommendations available at the moment. Try exploring products!
      </div>
    );
  }

  return (
    <div className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((x) => (
        <div key={x.id} className="relative group">
          {/* Optional AI badge / tooltip */}
          <div className="absolute top-2 left-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full z-10">
            Recommended
          </div>
          <ProductCard id={x.id} title={x.name} price={x.price} image={x.imageUrl} />
        </div>
      ))}
    </div>
  );
}