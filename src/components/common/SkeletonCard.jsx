import React from 'react';

export default function SkeletonCard({ height = 160, titleWidth = '75%', priceWidth = '30%' }) {
  return (
    <div className="animate-pulse border rounded-xl p-3 bg-white shadow-sm">
      {/* Image Placeholder */}
      <div
        className="bg-gray-200 rounded-lg mb-3 w-full"
        style={{ height: `${height}px` }}
      />

      {/* Title Placeholder */}
      <div
        className="h-4 bg-gray-200 rounded mb-2"
        style={{ width: titleWidth }}
      />

      {/* Price Placeholder */}
      <div
        className="h-4 bg-gray-200 rounded"
        style={{ width: priceWidth }}
      />
    </div>
  );
}
