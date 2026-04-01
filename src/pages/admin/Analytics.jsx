import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard.jsx";

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState({});
  const [salesData, setSalesData] = useState([]);
  const [trafficData, setTrafficData] = useState([]);

  // Fetch KPI & chart data
  useEffect(() => {
    async function fetchData() {
      try {
        const kpiRes = await api("analytics", "/kpis");
        const salesRes = await api("analytics", "/sales-trends");
        const trafficRes = await api("analytics", "/traffic-trends");

        setKpis(kpiRes);
        setSalesData(salesRes);
        setTrafficData(trafficRes);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const kpiCards = [
    { title: "Total Sales", value: kpis.totalSales || 0 },
    { title: "Total Orders", value: kpis.totalOrders || 0 },
    { title: "Total Users", value: kpis.totalUsers || 0 },
    { title: "Revenue", value: kpis.revenue ? `₹${kpis.revenue}` : "₹0" },
  ];

  return (
    <div className="p-4 space-y-6 max-w-7xl mx-auto">

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : kpiCards.map((kpi) => (
              <div key={kpi.title} className="bg-white rounded-2xl p-6 shadow hover:shadow-md transition">
                <h3 className="text-sm text-gray-500">{kpi.title}</h3>
                <p className="text-2xl font-bold mt-2">{kpi.value}</p>
              </div>
            ))}
      </div>

      {/* SALES TRENDS CHART */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">Sales Trends</h3>
        {loading ? (
          <SkeletonCard />
        ) : (
          <div className="space-y-2">
            {salesData.map((d,i)=> (
              <div key={i} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-500">{d.date}</div>
                <div className="h-3 bg-blue-200 rounded" style={{width: `${Math.round((Number(d.sales||0)/Math.max(1,...salesData.map(x=>Number(x.sales||0))))*100)}%`}} />
                <div className="text-xs text-gray-600 ml-2">{d.sales}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* TRAFFIC TRENDS CHART */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">Traffic Trends</h3>
        {loading ? (
          <SkeletonCard />
        ) : (
          <div className="space-y-2">
            {trafficData.map((d,i)=> (
              <div key={i} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-500">{d.date}</div>
                <div className="h-3 bg-green-200 rounded" style={{width: `${Math.round((Number(d.visits||0)/Math.max(1,...trafficData.map(x=>Number(x.visits||0))))*100)}%`}} />
                <div className="text-xs text-gray-600 ml-2">{d.visits}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Predictions Placeholder */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">AI Predictions & Alerts</h3>
        {loading ? (
          <SkeletonCard height={150} />
        ) : (
          <p className="text-gray-600">Future sales, stock alerts, and recommendations will appear here.</p>
        )}
      </div>
    </div>
  );
}
