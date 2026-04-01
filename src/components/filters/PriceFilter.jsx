import React from 'react';

export default function PriceFilter({ value = [0, 99999], setValue }) {
  const [min, max] = value;

  const handleMinChange = (e) => {
    const val = Number(e.target.value || 0);
    setValue([val, Math.max(val, max)]); // Ensure min ≤ max
  };

  const handleMaxChange = (e) => {
    const val = Number(e.target.value || 0);
    setValue([Math.min(val, min), val]); // Ensure max ≥ min
  };

  return (
    <div className="p-4 bg-white rounded-xl shadow">
      <label className="text-sm font-medium mb-2 block">Price Range</label>
      <div className="flex gap-3">
        <input
          type="number"
          value={min}
          onChange={handleMinChange}
          className="w-full border rounded-xl p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          placeholder="Min"
          aria-label="Minimum price"
          min={0}
        />
        <input
          type="number"
          value={max}
          onChange={handleMaxChange}
          className="w-full border rounded-xl p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          placeholder="Max"
          aria-label="Maximum price"
          min={0}
        />
      </div>
    </div>
  );
}
