import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import ProductCard from "../../components/product/ProductCard";
import SkeletonCard from "../../components/common/SkeletonCard";
import CategoryFilter from "../../components/filters/CategoryFilter";
import PriceFilter from "../../components/filters/PriceFilter";

export default function AdminProducts() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 99999]);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        let data = await api("admin", "/products");
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) => {
    const inCategory = category === "all" || p.category === category;
    const inPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return inCategory && inPrice;
  });

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Products</h2>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <CategoryFilter selected={category} setSelected={setCategory} />
        <PriceFilter value={priceRange} setValue={setPriceRange} />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading
          ? Array.from({ length: 8 }).map((_, idx) => <SkeletonCard key={idx} />)
          : filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.name}
                price={product.price}
                image={product.images?.[0]?.url || null}
              />
            ))}
      </div>

      {/* AI Insights */}
      <div className="mt-8 bg-gray-50 p-4 rounded-xl text-gray-600 text-sm">
        AI Insights: Highlight trending products, low-stock alerts, and recommended price adjustments.
      </div>
    </div>
  );
}