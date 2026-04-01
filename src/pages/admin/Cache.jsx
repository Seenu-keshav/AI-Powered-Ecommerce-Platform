import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";
import { Trash2, RefreshCcw } from "lucide-react";

export default function AdminCache() {
  const [loading, setLoading] = useState(true);
  const [cacheStats, setCacheStats] = useState({});
  const [cacheItems, setCacheItems] = useState([]);

  useEffect(() => {
    async function fetchCache() {
      try {
        const stats = await api("admin", "/cache/stats");
        const items = await api("admin", "/cache/items");
        setCacheStats(stats);
        setCacheItems(items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCache();
  }, []);

  const handleClearCache = () => {
    if (window.confirm("Are you sure you want to clear all cache?")) {
      // AI-ready: API call to clear cache
      setCacheItems([]);
      alert("Cache cleared successfully!");
    }
  };

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Cache Management</h2>
        <button
          onClick={handleClearCache}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          <Trash2 className="h-4 w-4" /> Clear Cache
        </button>
      </div>

      {/* Cache Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : [
              { title: "Total Items", value: cacheStats.totalItems || 0 },
              { title: "Hit Rate", value: cacheStats.hitRate ? `${cacheStats.hitRate}%` : "0%" },
              { title: "Miss Rate", value: cacheStats.missRate ? `${cacheStats.missRate}%` : "0%" },
              { title: "Last Cleared", value: cacheStats.lastCleared || "N/A" },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl p-6 shadow hover:shadow-md transition">
                <h3 className="text-sm text-gray-500">{card.title}</h3>
                <p className="text-2xl font-bold mt-2">{card.value}</p>
              </div>
            ))}
      </div>

      {/* Cached Items Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">
        {loading ? (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Key</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cacheItems.map((item) => (
                <tr key={item.key}>
                  <td className="px-6 py-4 whitespace-nowrap">{item.key}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.size}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{item.lastUpdated}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                    <button
                      onClick={() => alert(`Clearing cache key: ${item.key}`)}
                      className="p-2 bg-yellow-100 text-yellow-600 rounded-lg hover:bg-yellow-200 transition"
                    >
                      <RefreshCcw className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {cacheItems.length === 0 && !loading && (
                <tr>
                  <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                    No cache items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* AI Recommendations Placeholder */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">AI Suggestions</h3>
        <p className="text-gray-600">AI will recommend optimal cache clearing strategies and performance improvements here.</p>
      </div>
    </div>
  );
}