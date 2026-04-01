import React, { useState } from "react";
import { Menu, X, ShoppingCart, Search, Bot } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePopup, setActivePopup] = useState(null);

  // Navbar link items
  const navItems = [
    { label: "Home", key: "home" },
    { label: "Products", key: "products" },
    { label: "Categories", key: "categories" },
    { label: "Offers", key: "offers" },
    { label: "Assistant", key: "assistant", icon: <Bot size={14} /> },
    { label: "Admin", key: "admin" },
  ];

  // Popup information
  const popupContent = {
    home: {
      title: "🏠 Welcome to ShopXAI",
      desc: "An AI-powered home where products adapt to you in real time.",
    },
    products: {
      title: "🛍️ AI Product Discovery",
      desc: "Explore items intelligently ranked by trends & behavior.",
    },
    categories: {
      title: "📦 Smart Categories",
      desc: "AI dynamically groups products based on user patterns.",
    },
    offers: {
      title: "🔥 Smart Offers",
      desc: "AI predicts discounts and gives personalized deals.",
    },
    assistant: {
      title: "🤖 AI Shopping Assistant",
      desc: "Chat with our AI bot for recommendations & answers.",
    },
    admin: {
      title: "🧠 AI Admin Dashboard",
      desc: "Manage analytics, AI models & product automation.",
    },
    search: {
      title: "🔍 Smart Search",
      desc: "AI-based semantic search that understands intent.",
    },
    cart: {
      title: "🛒 Your Cart",
      desc: "Tracks price drops, stock alerts & offer predictions.",
    },
    login: {
      title: "🔐 Login / Register",
      desc: "Secure auth + AI fraud detection & suggestions.",
    },
  };

  return (
    <>
      {/* Header */}
      <header className="border-b bg-white/70 backdrop-blur-md px-5 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">

        {/* Logo */}
        <div
          onClick={() => setActivePopup("home")}
          className="font-extrabold text-2xl tracking-tight text-blue-600 cursor-pointer"
        >
          ShopX<span className="text-gray-900">AI</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActivePopup(item.key)}
              className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition"
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* Search Button */}
          <button
            onClick={() => setActivePopup("search")}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 border rounded-xl hover:bg-gray-100 transition"
          >
            <Search size={18} />
            <span className="text-sm">Search</span>
          </button>

          {/* Cart */}
          <button
            onClick={() => setActivePopup("cart")}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <ShoppingCart size={22} />
            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>

          {/* Login */}
          <button
            onClick={() => setActivePopup("login")}
            className="hidden sm:flex px-3 py-1.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Login
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Slide Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg px-5 py-4 space-y-3 border-b animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActivePopup(item.key);
                setMobileOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-700 hover:text-blue-600 transition"
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => {
              setActivePopup("login");
              setMobileOpen(false);
            }}
            className="w-full bg-blue-600 text-white py-2 rounded-xl mt-2"
          >
            Login
          </button>
        </div>
      )}

      {/* Popup Modal */}
      {activePopup && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999]">
          <div className="bg-white max-w-md w-[90%] p-6 rounded-2xl shadow-xl animate-fade-in">
            <h2 className="text-2xl font-bold text-blue-600">
              {popupContent[activePopup].title}
            </h2>
            <p className="mt-3 text-gray-700 text-sm leading-relaxed">
              {popupContent[activePopup].desc}
            </p>

            <button
              onClick={() => setActivePopup(null)}
              className="mt-5 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
