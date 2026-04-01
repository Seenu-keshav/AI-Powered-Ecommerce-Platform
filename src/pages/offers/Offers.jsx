import React from "react";
import { Gift, Percent, Zap, BadgePercent } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Offers() {
  const nav = useNavigate();

  const topOffers = [
    {
      title: "AI Smart Deals",
      desc: "Save up to 70% on trending AI gadgets!",
      bg: "from-purple-600 to-indigo-600",
      icon: <Zap className="w-8 h-8 text-white" />,
      link: "/category/electronics",
    },
    {
      title: "Fashion Fiesta",
      desc: "Flat 60% off on top clothing brands",
      bg: "from-pink-500 to-red-500",
      icon: <Percent className="w-8 h-8 text-white" />,
      link: "/category/fashion",
    },
    {
      title: "Beauty Essentials",
      desc: "Up to 50% off skincare + cosmetics",
      bg: "from-rose-500 to-orange-500",
      icon: <Gift className="w-8 h-8 text-white" />,
      link: "/category/beauty",
    },
  ];

  const flashDeals = [
    { title: "AI Earbuds", price: "₹999", old: "₹2999", img: "https://via.placeholder.com/200" },
    { title: "Smartwatch Pro", price: "₹1499", old: "₹3999", img: "https://via.placeholder.com/200" },
    { title: "Gaming Mouse", price: "₹599", old: "₹1499", img: "https://via.placeholder.com/200" },
  ];

  return (
    <div className="p-5 space-y-8">

      {/* -------------------------------- */}
      {/* Banner */}
      {/* -------------------------------- */}
      <div className="rounded-2xl p-10 bg-gradient-to-r from-pink-500 to-yellow-500 text-white shadow-xl">
        <h1 className="text-4xl font-extrabold">🔥 Mega Shopping Festival</h1>
        <p className="text-lg mt-2 opacity-90">
          AI-powered exclusive deals – Limited Time Only!
        </p>
      </div>

      {/* -------------------------------- */}
      {/* Top Offers (Gradient Cards) */}
      {/* -------------------------------- */}
      <h2 className="text-2xl font-bold">Top Offers</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topOffers.map((o, i) => (
          <div
            key={i}
            onClick={() => nav(o.link)}
            className={`cursor-pointer rounded-xl p-6 bg-gradient-to-br ${o.bg} shadow-lg text-white hover:scale-[1.02] active:scale-95 transition`}
          >
            <div className="flex items-center gap-4">
              {o.icon}
              <div>
                <div className="text-xl font-semibold">{o.title}</div>
                <div className="text-sm opacity-80">{o.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* -------------------------------- */}
      {/* Flash Deals */}
      {/* -------------------------------- */}
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <BadgePercent className="w-6 h-6 text-red-600" />
        Flash Deals 🔥
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {flashDeals.map((item, i) => (
          <div
            key={i}
            className="p-4 border rounded-xl bg-white shadow hover:shadow-xl transition cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-40 object-cover rounded-lg"
            />
            <div className="mt-3 font-semibold text-lg">{item.title}</div>
            <div className="text-green-600 font-bold">{item.price}</div>
            <div className="text-gray-500 line-through text-sm">{item.old}</div>
            <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg">
              Shop Now
            </button>
          </div>
        ))}
      </div>

      {/* -------------------------------- */}
      {/* Invite Offer */}
      {/* -------------------------------- */}
      <div className="p-6 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl text-white shadow-lg mt-8">
        <h2 className="text-2xl font-bold">Invite & Earn</h2>
        <p className="mt-1 opacity-90">
          Invite friends & get ₹200 wallet cashback instantly!
        </p>

        <button className="mt-4 px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow hover:bg-gray-100 transition">
          Invite Now
        </button>
      </div>
    </div>
  );
}
