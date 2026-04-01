import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard.jsx";

export default function TrafficAnalytics() {
  const [loading, setLoading] = useState(true);
  const [trafficData, setTrafficData] = useState([]);
  const [sourceData, setSourceData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [traffic, sources] = await Promise.all([
          api("admin", "/traffic"),
          api("admin", "/traffic-sources")
        ]);
        setTrafficData(traffic);
        setSourceData(sources);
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
      <h2 className="text-2xl font-bold text-gray-900">Traffic Analytics</h2>

      {loading ? (
        <SkeletonCard />
      ) : (
        <>
          {/* Traffic Trend */}
          <div className="bg-white p-4 rounded-2xl shadow">
            <h3 className="font-semibold mb-3">Visitors Over Time</h3>
            <div className="space-y-2">
              {trafficData.map((d,i)=> (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-24 text-xs text-gray-500">{d.date}</div>
                  <div className="h-3 bg-blue-200 rounded" style={{width: `${Math.round((Number(d.visitors||0)/Math.max(1,...trafficData.map(x=>Number(x.visitors||0))))*100)}%`}} />
                  <div className="text-xs text-gray-600 ml-2">{d.visitors}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="bg-white p-4 rounded-2xl shadow">
            <h3 className="font-semibold mb-3">Traffic Sources</h3>
            <div className="space-y-2">
              {sourceData.map((s,i)=> (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-32 text-sm text-gray-700">{s.source}</div>
                  <div className="h-3 bg-green-200 rounded flex-1" style={{width: `${Math.round((Number(s.visitors||0)/Math.max(1,...sourceData.map(x=>Number(x.visitors||0))))*100)}%`}} />
                  <div className="text-xs text-gray-600 ml-2">{s.visitors}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm mt-4">
            AI Insights: Predict traffic spikes, detect unusual traffic patterns, and recommend marketing adjustments.
          </div>
        </>
      )}
    </div>
  );
}
