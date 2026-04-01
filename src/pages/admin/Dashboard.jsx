import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard.jsx";
import { TrendingUp, ShoppingCart, DollarSign, RefreshCcw } from "lucide-react";

// lightweight UI: no external chart libs; simple bars below

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [salesData, setSalesData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const data = await api("admin", "/dashboard");
        setStats(data.stats);
        setSalesData(data.sales);
        setTopProducts(data.topProducts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboard();
  }, []);

  const maxAmount = Math.max(1, ...salesData.map(d => Number(d.amount || d.total || 0)))

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : [
              { title: "Total Orders", value: stats.totalOrders, icon: <ShoppingCart className="h-6 w-6 text-white" /> , bg: "bg-blue-500" },
              { title: "Total Revenue", value: `₹${stats.totalRevenue}`, icon: <DollarSign className="h-6 w-6 text-white" />, bg: "bg-green-500" },
              { title: "Pending Orders", value: stats.pendingOrders, icon: <RefreshCcw className="h-6 w-6 text-white" />, bg: "bg-yellow-500" },
              { title: "Top Trends", value: stats.topTrends, icon: <TrendingUp className="h-6 w-6 text-white" />, bg: "bg-purple-500" }
            ].map((card) => (
              <div key={card.title} className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow hover:shadow-md transition">
                <div className={`${card.bg} p-3 rounded-full flex items-center justify-center`}>{card.icon}</div>
                <div>
                  <p className="text-sm text-gray-500">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
              </div>
            ))}
      </div>

      {/* Sales Trend Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Sales Trend</h3>
        {loading ? (
          <SkeletonCard />
        ) : (
          <div className="space-y-2">
            {salesData.map((d,i)=> (
              <div key={i} className="flex items-center gap-3">
                <div className="w-28 text-xs text-gray-500">{d.date}</div>
                <div className="h-3 bg-blue-200 rounded" style={{width: `${Math.round((Number(d.amount||d.total||0)/maxAmount)*100)}%`}} />
                <div className="text-xs text-gray-600 ml-2">₹{d.amount||d.total}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Top Selling Products</h3>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {topProducts.map(product => (
              <div key={product.id} className="bg-gray-50 p-4 rounded-xl shadow hover:shadow-md transition">
                <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-lg mb-2"/>
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-gray-500">{product.sales} sales</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">AI Insights</h3>
        <p className="text-gray-600">
          AI predicts revenue trends, highlights emerging products, and alerts on inventory issues.
        </p>
      </div>

    </div>
  );
}
