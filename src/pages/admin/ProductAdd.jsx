import React, { useState, useEffect } from "react";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";

export default function AdminProductAdd() {
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState({
    name: "",
    sku: "",
    category: "",
    price: 0,
    quantity: 0,
    images: [],
    description: "",
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await api("admin", "/categories");
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setProduct((prev) => ({ ...prev, images: files }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(product).forEach((key) => {
        if (key === "images") {
          product.images.forEach((file) => formData.append("images", file));
        } else {
          formData.append(key, product[key]);
        }
      });
      await api("admin", "/products/add", { method: "POST", body: formData });
      alert("Product added successfully!");
      setProduct({ name:"", sku:"", category:"", price:0, quantity:0, images:[], description:"" });
    } catch (err) {
      console.error(err);
      alert("Failed to add product!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h2>

      {loading ? (
        <SkeletonCard />
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 space-y-4">

          <div>
            <label className="block font-medium mb-1">Product Name</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleInputChange}
              className="w-full border rounded-lg p-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">SKU</label>
            <input
              type="text"
              name="sku"
              value={product.sku}
              onChange={handleInputChange}
              className="w-full border rounded-lg p-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Category</label>
            <select
              name="category"
              value={product.category}
              onChange={handleInputChange}
              className="w-full border rounded-lg p-2"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Price</label>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleInputChange}
                className="w-full border rounded-lg p-2"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Quantity</label>
              <input
                type="number"
                name="quantity"
                value={product.quantity}
                onChange={handleInputChange}
                className="w-full border rounded-lg p-2"
                min="0"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">Images</label>
            <input
              type="file"
              multiple
              onChange={handleImageUpload}
              className="w-full border rounded-lg p-2"
            />
            {product.images.length > 0 && (
              <div className="flex gap-2 mt-2 flex-wrap">
                {product.images.map((file, idx) => (
                  <div key={idx} className="w-20 h-20 border rounded-lg overflow-hidden">
                    <img
                      src={URL.createObjectURL(file)}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={product.description}
              onChange={handleInputChange}
              className="w-full border rounded-lg p-2"
              rows="4"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add Product
          </button>

          {/* AI Suggestions */}
          <div className="bg-gray-50 p-3 rounded-lg mt-4 text-gray-600 text-sm">
            AI Suggestions: Auto-tagging keywords, price recommendations, stock alert predictions.
          </div>

        </form>
      )}
    </div>
  );
}