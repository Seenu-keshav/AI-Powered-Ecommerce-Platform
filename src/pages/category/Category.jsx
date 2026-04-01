import React, { useEffect, useState, useRef, useMemo } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../../components/product/ProductCard.jsx";
import SkeletonCard from "../../components/common/SkeletonCard.jsx";
import { api } from "../../services/api/client.js";

export default function Category() {
  const { category } = useParams(); // URL se category name
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortBy, setSortBy] = useState('relevance');

  const loaderRef = useRef(null);
  const PAGE_SIZE = 24;
  const MAX_ITEMS = 1000;

  // Load products
  const fetchPage = async (pg = 1, initial = false) => {
    if (!hasMore) return;
    setLoading(true);
    try {
      const list = await api('product', `/products?page=${pg}&limit=${PAGE_SIZE}&category=${encodeURIComponent(category)}`).catch(() => []);

      // Dummy fallback
      const dummyProducts = Array.from({ length: PAGE_SIZE }).map((_, i) => ({
        id: `dummy-${category}-${pg}-${i}`,
        name: `${category.toUpperCase()} AI Product ${i + 1}`,
        price: (Math.random() * 490 + 10).toFixed(2),
        image: `https://via.placeholder.com/300?text=${category}+AI+${i + 1}`,
      }));

      const finalList = list && list.length ? list : dummyProducts;

      setItems(prev => {
        const merged = initial ? finalList : [...prev, ...finalList];
        if (merged.length >= MAX_ITEMS) {
          setHasMore(false);
          return merged.slice(0, MAX_ITEMS);
        }
        return merged;
      });

      setPage(pg + 1);
      if (finalList.length < PAGE_SIZE) setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // Reset and fetch on category change
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    fetchPage(1, true);
  }, [category]);

  // Infinite scroll
  useEffect(() => {
    if (!loaderRef.current) return;
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          fetchPage(page);
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loaderRef.current, hasMore, loading, page]);

  // Filter & sort
  const filteredItems = useMemo(() => {
    let list = items.slice();

    const min = parseFloat(priceMin);
    const max = parseFloat(priceMax);
    if (!Number.isNaN(min)) list = list.filter(p => Number(p.price) >= min);
    if (!Number.isNaN(max)) list = list.filter(p => Number(p.price) <= max);

    if (sortBy === 'price_asc') list.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === 'price_desc') list.sort((a, b) => Number(b.price) - Number(a.price));
    else if (sortBy === 'newest') list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    return list;
  }, [items, priceMin, priceMax, sortBy]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 capitalize">{category} Products</h1>

      {/* PRICE & SORT FILTER */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div className="flex gap-3 items-center flex-wrap">
          <input value={priceMin} onChange={e => setPriceMin(e.target.value)} placeholder="Min price" type="number" className="px-3 py-2 border rounded-xl outline-none text-sm w-28" />
          <input value={priceMax} onChange={e => setPriceMax(e.target.value)} placeholder="Max price" type="number" className="px-3 py-2 border rounded-xl outline-none text-sm w-28" />
        </div>
        <div className="flex gap-3 items-center">
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-3 py-2 border rounded-xl outline-none text-sm">
            <option value="relevance">Sort: Relevance</option>
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
          <button onClick={() => { setPriceMin(''); setPriceMax(''); setSortBy('relevance'); }} className="px-3 py-2 bg-gray-100 rounded-xl text-sm hover:bg-gray-200">Reset</button>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map(p => (
          <ProductCard key={p.id} id={p.id} title={p.name} price={p.price} image={p.image} />
        ))}

        {loading && Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>

      {!loading && filteredItems.length === 0 && <div className="text-gray-500 mt-6 text-center">No products found.</div>}

      {/* Infinite scroll loader */}
      <div ref={loaderRef} className="h-10 mt-6 flex justify-center items-center text-gray-500">
        {hasMore && !loading ? 'Loading more...' : ''}
      </div>
    </div>
  );
}