import React from 'react';

export default function CategoryFilter({ selected, setSelected, categories = [] }) {
  // Default categories if none provided
  const defaultCategories = ['all', 'mobiles', 'fashion', 'electronics', 'home', 'beauty', 'sports'];
  const cats = categories.length ? categories : defaultCategories;

  return (
    <div className="p-4 bg-white rounded-xl shadow">
      <label htmlFor="category-select" className="text-sm font-medium mb-2 block">
        Category
      </label>
      <select
        id="category-select"
        value={selected}
        onChange={e => setSelected(e.target.value)}
        className="w-full border rounded-xl p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
        aria-label="Select product category"
      >
        {cats.map(c => (
          <option key={c} value={c}>
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}
