import React, { useState, useEffect } from "react";
import SkeletonCard from "../../components/common/SkeletonCard";
import { api } from "../../services/api/client.js";
import { User, Bell, CreditCard, Lock } from "lucide-react";

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState({
    profile: {},
    notifications: {},
    payment: {},
    security: {},
  });
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    async function fetchSettings() {
      setLoading(true);
      try {
        const data = await api("admin", "/settings");
        setSettings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  if (loading) return <SkeletonCard />;

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Settings</h2>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-6">
        {[
          { key: "profile", label: "Profile", icon: <User /> },
          { key: "notifications", label: "Notifications", icon: <Bell /> },
          { key: "payment", label: "Payment", icon: <CreditCard /> },
          { key: "security", label: "Security", icon: <Lock /> },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 font-medium border-b-2 ${
              activeTab === tab.key
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
            } transition`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        {activeTab === "profile" && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Profile Information</h3>
            <p>Name: {settings.profile.name}</p>
            <p>Email: {settings.profile.email}</p>
          </div>
        )}
        {activeTab === "notifications" && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Notification Preferences</h3>
            <p>Email Alerts: {settings.notifications.email ? "Enabled" : "Disabled"}</p>
            <p>SMS Alerts: {settings.notifications.sms ? "Enabled" : "Disabled"}</p>
          </div>
        )}
        {activeTab === "payment" && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Payment Methods</h3>
            {settings.payment.methods?.map((m, idx) => (
              <p key={idx}>{m.type} ending {m.last4}</p>
            ))}
          </div>
        )}
        {activeTab === "security" && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Security Settings</h3>
            <p>Two-Factor Authentication: {settings.security.twoFactor ? "Enabled" : "Disabled"}</p>
            <p>Last Password Change: {settings.security.lastPasswordChange}</p>
          </div>
        )}
      </div>

      {/* AI Insights */}
      <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm mt-4">
        AI Insights: Suggest security improvements, preferred notification settings, and payment optimizations.
      </div>
    </div>
  );
}