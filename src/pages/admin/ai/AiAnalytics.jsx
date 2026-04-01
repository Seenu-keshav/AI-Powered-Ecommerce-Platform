import React, { useEffect, useState } from 'react';
import { api } from '../../../services/api/client.js';
import SkeletonCard from '../../../components/common/SkeletonCard.jsx';

export default function AiAnalytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await api('ai', '/ai/analytics', { method: 'GET' });
        setStats(res || { tags: 0, chats: 0, recs: 0, trends: [], categories: [] });
      } catch (err) {
        console.error(err);
        setStats({ tags: 0, chats: 0, recs: 0, trends: [], categories: [] });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array(3).fill(0).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const { tags, chats, recs, trends = [], categories = [] } = stats;

  const maxTrend = Math.max(1, ...trends.map(t => Number(t.value || 0)));
  const maxCategory = Math.max(1, ...categories.map(c => Number(c.value || 0)));

  return (
    <div className="p-4 space-y-4">
      {/* Top Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <div className="text-sm text-gray-600">Tagging Events</div>
          <div className="text-2xl font-semibold">{tags}</div>
        </div>
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <div className="text-sm text-gray-600">Chat Messages</div>
          <div className="text-2xl font-semibold">{chats}</div>
        </div>
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <div className="text-sm text-gray-600">Recommendations</div>
          <div className="text-2xl font-semibold">{recs}</div>
        </div>
      </div>

      {/* Trend Bars */}
      <div className="p-4 rounded-xl border bg-white shadow-sm">
        <h3 className="text-lg font-semibold mb-2">Event Trends</h3>
        {trends.length === 0 ? (
          <div className="text-sm text-gray-500">No trend data available.</div>
        ) : (
          <div className="space-y-2">
            {trends.map((t,i)=> (
              <div key={i} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-500">{t.date}</div>
                <div className="h-3 bg-blue-200 rounded" style={{width: `${Math.round((Number(t.value||0)/maxTrend)*100)}%`}} />
                <div className="text-xs text-gray-600 ml-2">{t.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Category Bars */}
      <div className="p-4 rounded-xl border bg-white shadow-sm">
        <h3 className="text-lg font-semibold mb-2">Category Distribution</h3>
        {categories.length === 0 ? (
          <div className="text-sm text-gray-500">No category data available.</div>
        ) : (
          <div className="space-y-2">
            {categories.map((c,i)=> (
              <div key={i} className="flex items-center gap-3">
                <div className="w-32 text-sm text-gray-700">{c.name}</div>
                <div className="h-3 bg-green-200 rounded flex-1" style={{width: `${Math.round((Number(c.value||0)/maxCategory)*100)}%`}} />
                <div className="text-xs text-gray-600 ml-2">{c.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
