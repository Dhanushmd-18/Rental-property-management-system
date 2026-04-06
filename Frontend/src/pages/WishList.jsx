import React, { useState, useEffect } from "react";
import { Heart, Home, ArrowRight, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import PropertyCard from "../components/PropertyCard";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await api.get("/wishlist");
      setWishlistItems(res.data);
    } catch (err) {
      console.error("Error fetching wishlist", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (wishlistId) => {
    try {
      await api.delete(`/wishlist/${wishlistId}`);
      setWishlistItems(wishlistItems.filter((item) => item.id !== wishlistId));
    } catch (err) {
      alert("Could not remove item");
    }
  };

  if (loading)
    return (
      <div className="p-20 text-center font-bold text-blue-600">
        Loading your favorites...
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-red-50 p-3 rounded-2xl text-red-500">
          <Heart size={32} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            Wishlist
          </h1>
          <p className="text-gray-500 font-medium">Your saved dream stays</p>
        </div>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="relative group">
              <PropertyCard property={item.property} />

              <button
                onClick={() => removeFromWishlist(item.id)}
                className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md p-2 rounded-full text-red-500 shadow-lg hover:bg-red-500 hover:text-white transition-all"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Home className="text-gray-300" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">
            Your wishlist is empty
          </h2>
          <p className="text-gray-500 mt-2 mb-8">
            Save properties you like to view them later.
          </p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100"
          >
            Explore Properties <ArrowRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
