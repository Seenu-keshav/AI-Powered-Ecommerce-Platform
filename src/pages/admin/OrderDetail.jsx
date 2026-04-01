import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";
import { Edit3, RefreshCcw } from "lucide-react";

export default function AdminOrderDetail({ orderId }) {
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await api("admin", `/orders/${orderId}`);
        setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return <SkeletonCard />;
  }

  if (!order) {
    return (
      <div className="p-4 text-center text-gray-500">
        Order not found.
      </div>
    );
  }

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">

      {/* Order Summary */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Order #{order.id}</h2>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <p><span className="font-medium">Date:</span> {order.date}</p>
          <p><span className="font-medium">Status:</span> <span className={`font-semibold ${order.status === "Delivered" ? "text-green-600" : order.status === "Pending" ? "text-yellow-500" : "text-red-600"}`}>{order.status}</span></p>
          <p><span className="font-medium">Total:</span> ₹{order.total}</p>
          <p><span className="font-medium">Payment:</span> {order.paymentMethod}</p>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-2">
        <h3 className="text-lg font-semibold">Customer Information</h3>
        <p><span className="font-medium">Name:</span> {order.customer.name}</p>
        <p><span className="font-medium">Email:</span> {order.customer.email}</p>
        <p><span className="font-medium">Phone:</span> {order.customer.phone}</p>
        <p><span className="font-medium">Address:</span> {order.customer.address}</p>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Products</h3>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subtotal</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {order.products.map((p) => (
              <tr key={p.sku}>
                <td className="px-6 py-4 whitespace-nowrap">{p.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.sku}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.qty}</td>
                <td className="px-6 py-4 whitespace-nowrap">₹{p.price}</td>
                <td className="px-6 py-4 whitespace-nowrap">₹{p.qty * p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Shipping & Billing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Shipping Details</h3>
          <p><span className="font-medium">Method:</span> {order.shipping.method}</p>
          <p><span className="font-medium">Tracking:</span> {order.shipping.trackingNumber || "N/A"}</p>
          <p><span className="font-medium">Address:</span> {order.shipping.address}</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Billing Details</h3>
          <p><span className="font-medium">Method:</span> {order.billing.method}</p>
          <p><span className="font-medium">Address:</span> {order.billing.address}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          <Edit3 className="h-4 w-4" /> Update Status
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition">
          Cancel / Refund
        </button>
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">AI Insights</h3>
        <p className="text-gray-600">
          AI predicts delivery time, highlights potential delays, and detects suspicious/fraudulent patterns in this order.
        </p>
      </div>

    </div>
  );
}
