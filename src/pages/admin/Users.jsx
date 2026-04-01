import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";
import { User, Activity, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminUsers() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      try {
        const data = await api("admin", "/users");
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Users</h2>

      {/* Search Bar */}
      <div className="flex items-center gap-2 mb-4">
        <Search className="h-5 w-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search users by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl p-2 flex-1"
        />
      </div>

      {/* Users Table */}
      {loading ? (
        <SkeletonCard />
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow p-4">
          <table className="w-full text-left table-auto">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Engagement</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 flex items-center gap-2">
                    <User className="h-5 w-5 text-blue-600" /> {user.name}
                  </td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">{user.phone}</td>
                  <td className="p-3 flex items-center gap-1">
                    <Activity className="h-4 w-4 text-green-500" />
                    {user.engagementScore}
                  </td>
                  <td className="p-3">
                    <Link
                      to={`/admin/users/${user.id}`}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* AI Insights */}
      <div className="bg-gray-50 p-4 rounded-xl text-gray-600 text-sm mt-4">
        AI Insights: Shows user engagement, predicts churn, and highlights high-value users for promotions.
      </div>
    </div>
  );
}
