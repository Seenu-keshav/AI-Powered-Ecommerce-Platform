import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { api } from "../../services/api/client.js";

export default function ProductCard({ id, title, price, image }) {
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!id) return;
    setLoading(true);
    try {
      await api(
        "order",
        `/cart?userId=demo-user&productId=${encodeURIComponent(id)}&qty=1&price=${encodeURIComponent(price)}`,
        { method: "POST" }
      );
      alert("Product added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add product to cart.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group relative rounded-2xl border bg-white shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">

      {/* Wishlist Button */}
      <button
        aria-label="Add to wishlist"
        className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow hover:bg-gray-100 transition"
      >
        <Heart size={18} className="text-gray-600 hover:text-red-500 transition" />
      </button>

      {/* Product Image */}
      <Link to={id ? `/products/${id}` : "#"} className="block">
        <div className="h-56 w-full overflow-hidden bg-gray-100">
          <img
            src={image || "https://via.placeholder.com/300x300.png?text=Product"}
            alt={title || "Product image"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4">
        <Link to={id ? `/products/${id}` : "#"} className="block">
          <h3 className="font-semibold text-gray-900 text-lg line-clamp-2 group-hover:text-blue-600 transition">
            {title}
          </h3>
        </Link>

        <p className="mt-2 text-blue-600 font-bold text-xl">${price}</p>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          <ShoppingCart size={18} /> {loading ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
