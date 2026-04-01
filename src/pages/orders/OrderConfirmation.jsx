import React from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function OrderConfirmation() {
  const { orderId } = useParams();

  return (
    <div className="p-6 flex justify-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6 text-center space-y-4">

        {/* Success Icon */}
        <div className="flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800">
          Order Confirmed 🎉
        </h1>

        {/* Message */}
        <p className="text-gray-600 text-sm">
          Thank you for your purchase! Your order has been successfully placed.
        </p>

        {/* Order ID Box */}
        <div className="bg-gray-100 p-3 rounded-lg text-gray-700 text-sm">
          <span className="font-semibold">Order ID:</span> {orderId}
        </div>

        {/* CTA Button */}
        <Link
          to="/dashboard/orders"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
        >
          View Your Orders
        </Link>

      </div>
    </div>
  );
}
