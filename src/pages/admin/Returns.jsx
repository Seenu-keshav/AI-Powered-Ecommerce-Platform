import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";

export default function AdminReturns() {
  const [loading, setLoading] = useState(true);
  const [returns, setReturns] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function fetchReturns() {
      setLoading(true);
      try {
        const data = await api("admin", "/returns");
        setReturns(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchReturns();
  }, []);

  const filteredReturns = returns.filter(
    (r) => statusFilter === "all" || r.status.toLowerCase() === statusFilter
  );

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Returns</h2>

      {/* Status Filter */}
      <div className="mb-6 flex gap-3 flex-wrap">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium ${
              statusFilter === status
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            } transition`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Returns Table */}
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={idx}>
                    <td colSpan={6} className="px-4 py-3">
                      <SkeletonCard />
                    </td>
                  </tr>
                ))
              : filteredReturns.map((ret) => (
                  <tr key={ret.id} className="border-b hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-medium">{ret.orderId}</td>
                    <td className="px-4 py-3">{ret.productName}</td>
                    <td className="px-4 py-3">{ret.customerName}</td>
                    <td className="px-4 py-3">{ret.reason}</td>
                    <td className="px-4 py-3 capitalize">{ret.status}</td>
                    <td className="px-4 py-3">{new Date(ret.date).toLocaleDateString()}</td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* AI Insights */}
      <div className="mt-6 bg-gray-50 p-4 rounded-xl text-gray-600 text-sm">
        AI Insights: Detect high-frequency return products, predict reasons, and alert for potential quality issues.
      </div>
    </div>
  );
}
