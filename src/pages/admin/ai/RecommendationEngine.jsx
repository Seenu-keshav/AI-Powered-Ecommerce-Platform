import React, { useState } from "react";
import { Loader2, Sparkles, BarChart2 } from "lucide-react";
import SkeletonCard from "../../../components/common/SkeletonCard.jsx";
import { api } from "../../../services/api/client.js";

export default function AdminRecommendationEngine() {
  const [loading, setLoading] = useState(false);
  const [productId, setProductId] = useState("");
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    if (!productId.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      // Replace with actual AI recommendation API
      const res = await api("ai", `/ai/recommendations?productId=${encodeURIComponent(productId)}`, {
        method: "POST",
      });

      setResult(
        res || {
          title: "Recommended Products",
          items: [
            { name: "Wireless Headphones", score: "92%" },
            { name: "Bluetooth Speaker", score: "88%" },
            { name: "Smart Watch", score: "84%" },
          ],
        }
      );
    } catch (err) {
      console.error(err);
      setResult({
        title: "Error",
        items: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* HEADER */}
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Sparkles className="w-7 h-7 text-purple-500" /> AI Recommendation Engine
      </h1>

      {/* INPUT CARD */}
      <div className="rounded-2xl shadow-lg border border-gray-200 bg-white p-4">
        <div className="text-xl font-semibold mb-3">Generate Recommendations</div>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            placeholder="Enter Product ID..."
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="flex-1 border rounded-xl p-2"
          />
          <button
            onClick={handleGenerate}
            className="px-6 py-2 rounded-xl bg-blue-600 text-white flex items-center justify-center disabled:opacity-50"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Generate"}
          </button>
        </div>
      </div>

      {/* RESULTS */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      )}

      {result && !loading && (
        <div className="mt-6 rounded-2xl shadow-md border border-gray-200 bg-white overflow-hidden">
          <div className="p-4 border-b flex items-center gap-2 text-xl font-semibold">
            <BarChart2 className="w-6 h-6 text-blue-500" /> {result.title}
          </div>
          {result.items.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No recommendations found.</div>
          ) : (
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-xl shadow-sm hover:shadow-md transition bg-white"
                >
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-600">Match Score: {item.score}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
