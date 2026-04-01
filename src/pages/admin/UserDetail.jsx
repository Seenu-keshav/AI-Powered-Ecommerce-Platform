import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";
import { User, Package, RefreshCcw, Activity } from "lucide-react";

export default function AdminUserDetail({ userId }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      setLoading(true);
      try {
        const data = await api("admin", `/users/${userId}`);
        setUser(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [userId]);

  if (loading) return <SkeletonCard />;

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">User Detail</h2>

      {/* Profile */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border">
        <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
          <User className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">{user.name}</h3>
          <p className="text-gray-600 text-sm">{user.email}</p>
          <p className="text-gray-600 text-sm">{user.phone}</p>
        </div>
      </div>

      {/* Orders & Returns */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow p-4">
          <h4 className="font-semibold mb-3 flex items-center gap-2"><Package /> Orders</h4>
          {user.orders.length === 0 ? <p className="text-gray-500">No orders yet.</p> :
            user.orders.map((order) => (
              <div key={order.id} className="border-b py-2 flex justify-between">
                <span>Order #{order.id}</span>
                <span className="text-blue-600 font-medium">${order.total}</span>
              </div>
            ))
          }
        </div>

        <div className="bg-white rounded-2xl shadow p-4">
          <h4 className="font-semibold mb-3 flex items-center gap-2"><RefreshCcw /> Returns</h4>
          {user.returns.length === 0 ? <p className="text-gray-500">No returns yet.</p> :
            user.returns.map((ret) => (
              <div key={ret.id} className="border-b py-2 flex justify-between">
                <span>{ret.productName}</span>
                <span className="capitalize">{ret.status}</span>
              </div>
            ))
          }
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm mt-4 flex items-center gap-2">
        <Activity className="h-5 w-5 text-gray-500" />
        Predicted purchase behavior: Likely to buy electronics next month. Engagement score: High. Churn risk: Low.
      </div>
    </div>
  );
}
