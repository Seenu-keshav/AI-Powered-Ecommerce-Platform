import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Phone, MapPin, Edit3, Package, Settings } from "lucide-react";
import { api } from "../../services/api/client.js"; // AI-ready API client

// Reusable Components
function ProfileInfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      {icon}
      <span>{value || label}</span>
    </div>
  );
}

function QuickActionCard({ icon, title, description, link, bgColor = "bg-white" }) {
  return (
    <Link
      to={link}
      className={`flex items-center gap-4 ${bgColor} p-5 rounded-2xl shadow-sm border hover:shadow-md transition`}
    >
      <div className={`h-12 w-12 ${bgColor} rounded-xl flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </Link>
  );
}

function OrderCard({ order }) {
  return (
    <div className="border rounded-xl p-4 flex justify-between items-center hover:bg-gray-50 transition">
      <div>
        <p className="font-medium">Order #{order.id}</p>
        <p className="text-gray-600 text-sm">{order.items} items · ₹{order.total}</p>
      </div>
      <Link to={`/orders/${order.id}`} className="text-blue-600 font-medium hover:underline">
        View
      </Link>
    </div>
  );
}

export default function Account() {
  const [user, setUser] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);

  // AI-ready: Fetch user info + recent orders
  useEffect(() => {
    async function fetchData() {
      try {
        const userData = await api("user", "/account/demo-user");
        const ordersData = await api("order", "/orders?userId=demo-user&limit=5");
        setUser(userData);
        setRecentOrders(ordersData);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6 animate-fadeIn">

      {/* HEADER */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border">
        <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
          <User className="h-8 w-8 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Account</h2>
          <p className="text-gray-600 text-sm">Manage profile, orders, and preferences</p>
        </div>
      </div>

      {/* PROFILE INFO */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
            <Edit3 className="h-4 w-4" /> Edit
          </button>
        </div>

        <div className="space-y-3 text-gray-700">
          <ProfileInfoRow icon={<Mail className="h-5 w-5 text-blue-600" />} value={user.email || "example@gmail.com"} />
          <ProfileInfoRow icon={<Phone className="h-5 w-5 text-blue-600" />} value={user.phone || "+91 98765 43210"} />
          <ProfileInfoRow icon={<MapPin className="h-5 w-5 text-blue-600" />} value={user.address || "New Delhi, India"} />
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid md:grid-cols-2 gap-4">
        <QuickActionCard
          icon={<Package className="h-6 w-6 text-blue-600" />}
          title="Your Orders"
          description="View, track, and return orders"
          link="/orders"
        />
        <QuickActionCard
          icon={<Settings className="h-6 w-6 text-purple-600" />}
          title="Settings"
          description="Manage preferences & security"
          link="/settings"
          bgColor="bg-white"
        />
      </div>

      {/* RECENT ORDERS */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Orders</h3>

        {recentOrders.length ? (
          recentOrders.map(order => <OrderCard key={order.id} order={order} />)
        ) : (
          <p className="text-gray-500 text-sm">No recent orders found.</p>
        )}

        <div className="text-right mt-3">
          <Link className="text-blue-600 font-medium hover:underline" to="/orders">
            View all orders →
          </Link>
        </div>
      </div>
    </div>
  );
}
