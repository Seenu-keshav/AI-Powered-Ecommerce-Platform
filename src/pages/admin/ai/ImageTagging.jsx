import React, { useState } from "react";
import { Upload, Image as ImageIcon, Tag, Loader2, Check, Sparkles } from "lucide-react";
import SkeletonCard from "../../../components/common/SkeletonCard.jsx";
import { api } from "../../../services/api/client.js";

export default function AdminImageTagging() {
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState("");

  // Handle file upload
  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setPreview(URL.createObjectURL(uploadedFile));
    setLoading(true);
    setTags([]);
    setError("");

    try {
      // Call AI API for tagging
      const formData = new FormData();
      formData.append("image", uploadedFile);

      const res = await api("ai", "/ai/imagetag", {
        method: "POST",
        body: formData,
      });

      setTags(res?.tags || []);
    } catch (err) {
      console.error(err);
      setError("Failed to process image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto animate-fadeIn">

      {/* PAGE HEADER */}
      <div className="flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-blue-600" />
        <h1 className="text-2xl font-bold">AI Image Tagging</h1>
      </div>
      <p className="text-gray-600">
        Upload a product image and let AI automatically detect relevant tags.
      </p>

      {/* UPLOAD SECTION */}
      <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-6">
        <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center py-10 hover:border-blue-500 transition">
          <Upload className="h-10 w-10 text-gray-500" />
          <p className="mt-3 text-gray-600">Click or drag to upload product image</p>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>

        {/* IMAGE PREVIEW */}
        {preview && (
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={preview}
              alt="preview"
              className="w-full sm:w-48 h-48 object-cover rounded-xl border shadow-sm"
            />

            <div className="flex-1 space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-blue-600" />
                Detected Tags
              </h3>

              {/* LOADING STATE */}
              {loading && <SkeletonCard />}

              {/* ERROR MESSAGE */}
              {error && <div className="text-red-600">{error}</div>}

              {/* TAG RESULTS */}
              {!loading && !error && tags.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg flex items-center gap-2 text-sm"
                    >
                      <Tag className="h-4 w-4" /> {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* COMPLETION MESSAGE */}
              {!loading && tags.length > 0 && !error && (
                <div className="mt-4 flex items-center gap-2 text-green-600">
                  <Check className="h-5 w-5" />
                  AI tagging completed successfully.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* AI SUGGESTION BOX */}
      {tags.length > 0 && !loading && !error && (
        <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
          <h3 className="text-lg font-semibold">AI Insight</h3>
          <p className="text-gray-600">
            These tags can be used to improve product discoverability in search,
            recommendations, and category optimization.
          </p>
        </div>
      )}
    </div>
  );
}
