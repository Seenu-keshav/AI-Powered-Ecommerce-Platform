import React, { useEffect, useState } from 'react';
import { Loader2, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { api } from '../../services/api/client.js';
import ProductCard from '../../components/product/ProductCard.jsx';
import SkeletonCard from '../../components/common/SkeletonCard.jsx';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Fetch cart items
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const items = await api('order', '/cart?userId=demo-user');
        setCartItems(items || []);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    })();
  }, []);

  const updateQty = async (productId, qty) => {
    if (qty < 1) return;
    setUpdating(true);
    try {
      await api('order', `/cart?userId=demo-user&productId=${encodeURIComponent(productId)}&qty=${qty}`, { method: 'POST' });
      setCartItems(prev =>
        prev.map(item => item.id === productId ? { ...item, qty } : item)
      );
    } catch (err) {
      console.error(err);
    }
    setUpdating(false);
  };

  const removeItem = async (productId) => {
    setUpdating(true);
    try {
      await api('order', `/cart/remove?userId=demo-user&productId=${encodeURIComponent(productId)}`, { method: 'POST' });
      setCartItems(prev => prev.filter(item => item.id !== productId));
    } catch (err) {
      console.error(err);
    }
    setUpdating(false);
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-6 animate-fadeIn">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <ShoppingCart className="w-6 h-6 text-blue-600" /> Your Cart
      </h1>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, idx) => <SkeletonCard key={idx} />)}
        </div>
      ) : cartItems.length === 0 ? (
        <div className="text-center text-gray-500 p-10 border rounded-xl bg-white shadow-sm">
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-white p-4 rounded-2xl shadow-sm border hover:shadow-md transition">
              <img src={item.image || 'https://via.placeholder.com/150'} alt={item.title} className="w-32 h-32 object-cover rounded-xl border" />

              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-blue-600 font-bold text-xl">${item.price}</p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={updating}
                    className="px-2 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    disabled={updating}
                    className="px-2 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    disabled={updating}
                    className="ml-auto px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* TOTAL PRICE & CHECKOUT */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-sm border">
            <div className="text-lg font-semibold">Total: ${totalPrice.toFixed(2)}</div>
            <button className="mt-3 sm:mt-0 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
