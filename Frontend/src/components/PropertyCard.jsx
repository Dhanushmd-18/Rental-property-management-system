import { MapPin, Star, Bed, Bath, ArrowRight, Heart } from "lucide-react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const type = property.type || property.propertyType;
  const price = property.price ?? property.pricePerNight;
  const imageSrc =
    property.imageUrl ||
    property.img ||
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800";

  const handleAddToWishlist = async (e) => {
    e.stopPropagation();

    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    try {
      await api.post(`/wishlist/${property.id}`);
    } catch (error) {
      console.error("Error adding to wishlist", error);
    }
  };

  return (
    <div
      onClick={() => navigate(`/property/${property.id}`)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500"
    >
      {/* Image Area */}
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={imageSrc}
          alt={property.title || "Property"}
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800";
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            {type}
          </span>
        </div>
        <button
          onClick={handleAddToWishlist}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-md rounded-full hover:bg-white text-gray-600 hover:text-red-500 transition shadow-sm z-10"
        >
          <Heart size={18} />
        </button>
      </div>

      {/* Details Area */}
      <div className="p-5">
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
          <MapPin size={14} className="text-blue-500" />
          <span className="font-medium">{property.location || "Location"}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {property.title || "Property"}
        </h3>

        <div className="flex items-center justify-between mb-4 py-3 border-y border-gray-50">
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <Bed size={16} /> <span>{property.bedrooms || 2} Bed</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <Bath size={16} /> <span>{property.bathrooms || 1} Bath</span>
          </div>
          <div className="flex items-center gap-1 text-yellow-500 text-sm font-bold">
            <Star size={16} fill="currentColor" /> <span>4.8</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-black text-gray-900">₹{price}</p>
            <p className="text-xs text-gray-400 font-medium">total / night</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/booking?id=${property.id}`);
            }}
            className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-xl hover:bg-gray-900 transition-colors shadow-lg shadow-blue-200"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
