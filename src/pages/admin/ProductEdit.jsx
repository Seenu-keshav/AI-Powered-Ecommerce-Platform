import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../services/api/client.js";
import SkeletonCard from "../../components/common/SkeletonCard";

export default function AdminProductEdit() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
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
  const [newImages, setNewImages] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [prodData, catData] = await Promise.all([
          api("admin", `/products/${id}`),
          api("admin", "/categories"),
        ]);
        setProduct(prodData);
        setCategories(catData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
  };

  const handleRemoveExistingImage = (index) => {
    setProduct((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      Object.keys(product).forEach((key) => {
        if (key === "images") {
          product.images.forEach((file) => formData.append("existingImages", file));
        } else {
          formData.append(key, product[key]);
        }
      });
      newImages.forEach((file) => formData.append("newImages", file));
      await api("admin", `/products/edit/${id}`, { method: "PUT", body: formData });
      alert("Product updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update product!");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <SkeletonCard />;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Product</h2>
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
          <label className="block font-medium mb-1">Existing Images</label>
          <div className="flex gap-2 flex-wrap mb-2">
            {product.images.map((img, idx) => (
              <div key={idx} className="relative w-20 h-20 border rounded-lg overflow-hidden">
                <img src={img.url || img} alt="existing" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveExistingImage(idx)}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <label className="block font-medium mb-1">Upload New Images</label>
          <input
            type="file"
            multiple
            onChange={handleImageUpload}
            className="w-full border rounded-lg p-2"
          />
          {newImages.length > 0 && (
            <div className="flex gap-2 mt-2 flex-wrap">
              {newImages.map((file, idx) => (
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
          Update Product
        </button>

        {/* AI Suggestions */}
        <div className="bg-gray-50 p-3 rounded-lg mt-4 text-gray-600 text-sm">
          AI Suggestions: Price optimization, stock alerts, auto-tagging for SEO.
        </div>

      </form>
    </div>
  );
}