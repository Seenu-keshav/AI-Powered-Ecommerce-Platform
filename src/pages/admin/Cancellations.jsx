import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";
import { Trash2, Search } from "lucide-react";

export default function AdminCancellations() {
  const [loading, setLoading] = useState(true);
  const [cancellations, setCancellations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchCancellations() {
      try {
        const data = await api("admin", "/cancellations");
        setCancellations(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCancellations();
  }, []);

  const filteredCancellations = cancellations.filter(c =>
    c.orderId.includes(searchTerm) ||
    c.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (cancel) => {
    if (window.confirm(`Delete cancellation record for order ${cancel.orderId}?`)) {
      setCancellations(cancellations.filter(c => c.orderId !== cancel.orderId));
      alert("Record deleted successfully!");
    }
  };

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Cancellations</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by order/user/product"
            className="pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400 h-5 w-5" />
        </div>
      </div>

      {/* Cancellations Table */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">
        {loading ? (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCancellations.map(cancel => (
                <tr key={cancel.orderId}>
                  <td className="px-6 py-4 whitespace-nowrap">{cancel.orderId}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{cancel.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{cancel.productName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{cancel.reason}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{cancel.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                    <button
                      onClick={() => handleDelete(cancel)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCancellations.length === 0 && !loading && (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    No cancellations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* AI Predictions */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">AI Insights</h3>
        <p className="text-gray-600">
          AI will predict future cancellation trends, detect high-risk orders, and suggest mitigation strategies.
        </p>
      </div>
    </div>
  );
}
