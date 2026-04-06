import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X, CheckCircle } from 'lucide-react';

const ImageUpload = ({ onUploadSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'your_unsigned_preset'); // Create this in Cloudinary Settings

    try {
      const res = await fetch('https://api.cloudinary.com/v1_1/your_cloud_name/image/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setPreview(data.secure_url);
      onUploadSuccess(data.secure_url); // Send URL back to AddProperty.jsx
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-gray-700">Property Photo</label>
      
      <div className={`relative border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center
        ${preview ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-gray-50 hover:border-blue-400'}`}>
        
        {preview ? (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <button 
              onClick={() => setPreview(null)}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <X size={16} />
            </button>
            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-lg text-xs font-bold text-green-600">
              <CheckCircle size={12} /> Ready
            </div>
          </div>
        ) : (
          <>
            <div className="p-4 bg-white rounded-full shadow-sm text-blue-600 mb-3">
              <Upload size={24} />
            </div>
            <p className="text-sm font-medium text-gray-600">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG, or WEBP (max. 5MB)</p>
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={handleUpload}
              disabled={loading}
            />
          </>
        )}
        
        {loading && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-2xl">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;