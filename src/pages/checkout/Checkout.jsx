import React, { useEffect, useState } from "react";
import { api } from "../../services/api/client.js";
import { Loader2, ShoppingCart, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  // Fetch cart items
  useEffect(() => {
    (async () => {
      try {
        const cart = await api("cart", "/cart/items");
        setItems(cart || []);
        const t = (cart || []).reduce((sum, item) => sum + item.price * item.qty, 0);
        setTotal(t);
      } catch (err) {
        console.log("Error loading cart:", err);
      }
      setLoading(false);
    })();
  }, []);

  if (loading)
    return (
      <div className="p-6 flex justify-center">
        <Loader2 className="animate-spin w-6 h-6 text-blue-600" />
      </div>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-center gap-2 text-3xl font-bold">
        <ShoppingCart className="w-7 h-7 text-blue-600" />
        Checkout
      </div>

      {/* Cart Summary */}
      <div className="bg-white p-6 rounded-2xl shadow-md border space-y-4">
        <h2 className="text-xl font-semibold">Order Summary</h2>

        {items.length === 0 ? (
          <div className="text-gray-500 text-sm">Your cart is empty.</div>
        ) : (
          <div className="space-y-4">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between border-b pb-3"
              >
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">
                    Qty: {item.qty} × ₹{item.price}
                  </div>
                </div>
                <div className="font-semibold">₹{item.qty * item.price}</div>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-lg font-semibold">Total</div>
          <div className="text-xl font-bold text-green-600">₹{total}</div>
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={() => navigate("/checkout/address")}
        disabled={items.length === 0}
        className="w-full px-6 py-3 bg-blue-600 text-white text-lg font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-700 transition disabled:bg-gray-400"
      >
        Proceed to Address
        <ArrowRight className="w-5 h-5" />
      </button>

    </div>
  );
}
