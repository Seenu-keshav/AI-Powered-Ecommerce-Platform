import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api/client.js";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await api("order", "/orders?userId=demo-user");
        setOrders(data || []);
      } catch (err) {
        console.error(err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <div className="p-6 text-center text-gray-500">
        Loading your orders...
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="p-6 text-center text-gray-500">
        You have no orders yet.
      </div>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white p-4 rounded-2xl shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-3"
          >
            <div className="flex-1 space-y-1">
              <div className="text-sm text-gray-500">
                Order ID: <span className="font-semibold">{order.id}</span>
              </div>
              <div className="text-gray-700 font-medium">
                Status:{" "}
                <span
                  className={`${
                    order.status === "Delivered"
                      ? "text-green-600"
                      : order.status === "Processing"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </div>
              <div className="text-gray-500 text-sm">
                Placed on: {new Date(order.createdAt || Date.now()).toLocaleDateString()}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
              <div className="text-gray-700 font-semibold">
                ₹{order.total || 0}
              </div>
              <Link
                to={`/order-confirmation/${order.id}`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
