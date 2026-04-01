import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard.jsx";

export default function SalesReport() {
  const [loading, setLoading] = useState(true);
  const [salesData, setSalesData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [sales, products] = await Promise.all([
          api("admin", "/sales"),
          api("admin", "/top-products")
        ]);
        setSalesData(sales);
        setTopProducts(products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">

      <h2 className="text-2xl font-bold text-gray-900">Sales Report</h2>

      {loading ? (
        <SkeletonCard />
      ) : (
        <>
          {/* Sales Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="font-semibold mb-3">Sales Trend</h3>
              <div className="space-y-2">
                {salesData.map((d,i)=> (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-24 text-xs text-gray-500">{d.date}</div>
                    <div className="h-3 bg-blue-200 rounded" style={{width: `${Math.round((Number(d.total||0)/Math.max(1,...salesData.map(x=>Number(x.total||0))))*100)}%`}} />
                    <div className="text-xs text-gray-600 ml-2">₹{d.total}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="font-semibold mb-3">Top Selling Products</h3>
              <div className="space-y-2">
                {topProducts.map((p,i)=> (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-32 text-sm text-gray-700">{p.name}</div>
                    <div className="h-3 bg-green-200 rounded flex-1" style={{width: `${Math.round((Number(p.quantity||0)/Math.max(1,...topProducts.map(x=>Number(x.quantity||0))))*100)}%`}} />
                    <div className="text-xs text-gray-600 ml-2">{p.quantity}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm mt-4">
            AI Insights: Predict sales trends, identify low-stock products, and suggest promotions for high-demand items.
          </div>
        </>
      )}
    </div>
  );
}
