import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Minus, BarChart3, Filter } from "lucide-react";
import SkeletonCard from "../../../components/common/SkeletonCard.jsx";
import { api } from "../../../services/api/client.js";

export default function AdminProductRanking() {
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    (async () => {
      try {
        // Replace with actual API call
        const res = await api("ai", `/ai/product-rankings?category=${encodeURIComponent(category)}`, {
          method: "GET",
        });

        setProducts(
          res?.length
            ? res
            : [
                {
                  id: 1,
                  name: "Nike Air Max 2024",
                  rank: 1,
                  trend: "up",
                  sales: 1840,
                  img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba5?w=500",
                },
                {
                  id: 2,
                  name: "Smart LED TV 55”",
                  rank: 2,
                  trend: "down",
                  sales: 920,
                  img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
                },
                {
                  id: 3,
                  name: "Gaming Headset Pro",
                  rank: 3,
                  trend: "same",
                  sales: 540,
                  img: "https://images.unsplash.com/photo-1614368395730-d80c43f8f389?w=500",
                },
              ]
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [category]);

  const renderTrend = (t) => {
    if (t === "up") return <TrendingUp className="text-green-600 h-5 w-5" />;
    if (t === "down") return <TrendingDown className="text-red-600 h-5 w-5" />;
    return <Minus className="text-gray-500 h-5 w-5" />;
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-7 w-7 text-blue-600" />
          <h1 className="text-2xl font-bold">AI Product Ranking</h1>
        </div>

        <div className="flex items-center gap-3">
          <Filter className="h-5 w-5 text-gray-500" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="all">All Categories</option>
            <option value="fashion">Fashion</option>
            <option value="electronics">Electronics</option>
            <option value="home">Home & Living</option>
            <option value="fitness">Fitness</option>
          </select>
        </div>
      </div>

      <p className="text-gray-600">
        AI analyzes sales velocity, engagement, conversions & trends to generate a real-time ranking.
      </p>

      {/* RANKING TABLE */}
      <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Rank</th>
              <th className="p-4">Product</th>
              <th className="p-4">Trend</th>
              <th className="p-4">Sales</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="text-center py-10">
                  <SkeletonCard />
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-10 text-gray-500">
                  No product rankings available.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 font-semibold text-gray-900">#{p.rank}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.img} className="w-14 h-14 rounded-xl object-cover border" alt={p.name} />
                      <span className="font-medium text-gray-800">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-4">{renderTrend(p.trend)}</td>
                  <td className="p-4 font-medium">{p.sales.toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* INSIGHTS BOX */}
      <div className="bg-white p-6 border rounded-2xl shadow-sm space-y-2">
        <h3 className="text-lg font-semibold">AI Insight</h3>
        <p className="text-gray-600">
          Rankings are influenced by: conversion rates, search impressions, clicks, wishlist saves, and return rate.
        </p>
      </div>
    </div>
  );
}
