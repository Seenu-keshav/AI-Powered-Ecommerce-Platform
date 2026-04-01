import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Loader2 } from "lucide-react";

export default function CheckoutAddress() {
  const nav = useNavigate();

  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleContinue = () => {
    if (!line1 || !city || !zip) {
      setMsg("Please fill all the fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Save address temporarily (local storage)
      localStorage.setItem(
        "checkout_address",
        JSON.stringify({ line1, city, zip })
      );

      nav("/checkout/payment");
    }, 700);
  };

  return (
    <div className="p-6 max-w-lg mx-auto space-y-6">

      {/* Title */}
      <div className="flex items-center gap-2 text-3xl font-bold">
        <MapPin className="w-7 h-7 text-red-500" />
        Delivery Address
      </div>

      {/* Address Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md border space-y-4 animate-fadeIn">

        <h2 className="text-xl font-semibold">Enter Shipping Details</h2>

        <input
          className="border p-3 w-full rounded-xl"
          placeholder="Street / House No."
          value={line1}
          onChange={(e) => setLine1(e.target.value)}
        />

        <input
          className="border p-3 w-full rounded-xl"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          className="border p-3 w-full rounded-xl"
          placeholder="ZIP / Postal Code"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
        />

        {msg && (
          <div className="text-red-600 text-sm font-medium">{msg}</div>
        )}

        <button
          onClick={handleContinue}
          disabled={loading}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl 
                     text-lg font-semibold flex items-center justify-center gap-2
                     hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? (
            <Loader2 className="animate-spin w-5 h-5" />
          ) : (
            <>
              Continue to Payment
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
