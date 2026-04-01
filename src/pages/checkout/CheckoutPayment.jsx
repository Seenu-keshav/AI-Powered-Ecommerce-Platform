import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api/client.js";
import { CreditCard, Wallet, IndianRupee, Loader2, CheckCircle } from "lucide-react";

export default function CheckoutPayment() {
  const nav = useNavigate();
  const [method, setMethod] = useState("Card");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const methods = [
    { label: "Card", icon: <CreditCard className="w-5 h-5" /> },
    { label: "UPI", icon: <Wallet className="w-5 h-5" /> },
    { label: "COD", icon: <IndianRupee className="w-5 h-5" /> },
  ];

  async function handlePayment() {
    try {
      setLoading(true);
      setStatus("Processing payment...");

      // Create Order
      const order = await api("order", "/checkout?userId=demo-user", {
        method: "POST",
      });

      const reference = Date.now().toString();

      // Payment verification
      await api(
        "order",
        `/payment/verify?orderId=${order.id}&provider=${encodeURIComponent(
          method
        )}&reference=${reference}`,
        { method: "POST" }
      );

      setStatus("Payment successful!");

      setTimeout(() => nav(`/order-confirmation/${order.id}`), 800);
    } catch {
      setStatus("Payment failed! Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto space-y-6">

      {/* Title */}
      <h1 className="text-3xl font-bold">Payment</h1>

      {/* Payment Method Card */}
      <div className="bg-white rounded-2xl shadow-md border p-6 space-y-4 animate-fadeIn">
        <h2 className="text-xl font-semibold">Choose Payment Method</h2>

        <div className="space-y-3">
          {methods.map((m) => (
            <div
              key={m.label}
              onClick={() => setMethod(m.label)}
              className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition
                ${
                  method === m.label
                    ? "border-blue-600 bg-blue-50 shadow-sm"
                    : "border-gray-300"
                }`}
            >
              {m.icon}
              <span className="font-medium">{m.label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full py-3 bg-blue-600 text-white rounded-xl 
                     flex items-center justify-center gap-2 text-lg font-semibold
                     hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? (
            <Loader2 className="animate-spin w-5 h-5" />
          ) : (
            "Pay Now"
          )}
        </button>

        {status && (
          <div
            className={`flex items-center gap-2 text-sm font-medium mt-2 ${
              status.includes("successful") ? "text-green-600" : "text-gray-700"
            }`}
          >
            {status.includes("successful") && (
              <CheckCircle className="w-4 h-4" />
            )}
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
