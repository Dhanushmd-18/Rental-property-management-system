import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  Home,
  Loader2,
  Building2,
  Palmtree,
  Tent,
  Warehouse,
} from "lucide-react";
import api from "../api/axios";
import PropertyCard from "../components/PropertyCard";

const FALLBACK_PROPERTIES = [
  {
    id: 901,
    title: "Skyline Apartment",
    location: "Bengaluru",
    type: "APARTMENT",
    bedrooms: 2,
    bathrooms: 1,
    price: 15000,
    imageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000",
  },
  {
    id: 902,
    title: "Palm Beach Villa",
    location: "Goa",
    type: "BEACH",
    bedrooms: 3,
    bathrooms: 2,
    price: 22000,
    imageUrl:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000",
  },
  {
    id: 903,
    title: "Cozy Hillside Cabin",
    location: "Coorg",
    type: "CABIN",
    bedrooms: 2,
    bathrooms: 1,
    price: 12000,
    imageUrl:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1000",
  },
];

const CATEGORIES = [
  { id: "ALL", label: "All Stays", icon: <Home size={20} /> },
  { id: "APARTMENT", label: "Apartments", icon: <Building2 size={20} /> },
  { id: "VILLA", label: "Villas", icon: <Warehouse size={20} /> },
  { id: "CABIN", label: "Cabins", icon: <Tent size={20} /> },
  { id: "BEACH", label: "Beachfront", icon: <Palmtree size={20} /> },
];

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await api.get("/properties");
        setProperties(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Error fetching properties:", error);
        setProperties(FALLBACK_PROPERTIES);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  // Optimized Filter Logic using useMemo
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const title = p.title || "";
      const location = p.location || "";
      const type = p.type || p.propertyType || "";
      const matchesSearch =
        title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        activeCategory === "ALL" || type === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, properties]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search & Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="relative group flex-1 max-w-xl">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder="Where are you going?"
            className="pl-12 pr-4 py-4 w-full border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition shadow-sm bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button className="flex items-center gap-2 px-5 py-3.5 border border-gray-200 rounded-2xl hover:bg-gray-50 transition shadow-sm font-semibold text-gray-700">
          <SlidersHorizontal size={18} />
          Filters
        </button>
      </div>

      <div className="mb-6 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-500">
          {filteredProperties.length} result
          {filteredProperties.length === 1 ? "" : "s"} in Explore
        </p>
        {(searchTerm || activeCategory !== "ALL") && (
          <button
            onClick={() => {
              setSearchTerm("");
              setActiveCategory("ALL");
            }}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 transition hover:bg-slate-50"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Category Selection Bar */}
      <div className="flex items-center gap-8 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex flex-col items-center gap-2 min-w-fit transition-all border-b-2 pb-2 px-2 ${
              activeCategory === cat.id
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            {cat.icon}
            <span className="text-xs font-bold whitespace-nowrap">
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-3xl aspect-square mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Home className="text-gray-300" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                No matches found
              </h3>
              <p className="text-gray-500 mt-2 max-w-xs mx-auto">
                Try changing your search or category to find what you're looking
                for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("ALL");
                }}
                className="mt-8 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition"
              >
                Clear all filters
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Properties;
