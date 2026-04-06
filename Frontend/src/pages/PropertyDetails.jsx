import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Bed,
  Bath,
  User,
  ShieldCheck,
  Star,
  Coffee,
  Wifi,
  Car,
  Tv,
  ArrowLeft,
} from "lucide-react";
import api from "../api/axios.js";
import ReviewSection from "../components/ReviewSection";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await api.get(`/properties/${id}`);
        setProperty(response.data);
      } catch (err) {
        console.error("Could not fetch property details");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center text-blue-600 font-bold">
        Loading...
      </div>
    );
  if (!property)
    return <div className="text-center py-20">Property not found.</div>;

  const type = property.type || property.propertyType;
  const price = property.price ?? property.pricePerNight;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Navigation & Header */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Search
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            {property.title}
          </h1>
          <div className="flex items-center gap-4 mt-2 text-gray-600">
            <span className="flex items-center gap-1 font-semibold">
              <Star size={18} className="text-yellow-500 fill-yellow-500" />{" "}
              4.98
            </span>
            <span>•</span>
            <span className="underline font-medium">{property.location}</span>
          </div>
        </div>
      </div>

      {/* Image Gallery (Main Image) */}
      <div className="rounded-3xl overflow-hidden shadow-2xl mb-10 aspect-video">
        <img
          src={
            property.imageUrl ||
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
          }
          alt={property.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="border-b pb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Entire {type} hosted by a Pro
              </h2>
              <p className="text-gray-500 mt-1">
                {property.bedrooms} bedrooms • {property.bathrooms} bathrooms •
                4 guests
              </p>
            </div>
            <div className="h-14 w-14 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
              <User size={30} />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Description</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {property.description ||
                "Experience luxury and comfort in this beautifully designed space. Perfect for weekend getaways or long-term stays, this property offers everything you need for a memorable experience."}
            </p>
          </div>

          {/* Amenities Section */}
          <div className="border-t pt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              What this place offers
            </h3>
            <div className="grid grid-cols-2 gap-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <Wifi size={22} /> Fast WiFi
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Car size={22} /> Free Parking
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Coffee size={22} /> Kitchen
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Tv size={22} /> 65" HDTV
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 p-8 bg-white border border-gray-200 rounded-3xl shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black">₹{price}</span>
                <span className="text-gray-500">night</span>
              </div>
              <div className="text-sm font-bold flex items-center gap-1">
                <Star
                  size={14}
                  fill="currentColor"
                  className="text-yellow-500"
                />{" "}
                4.98
              </div>
            </div>

            <button
              onClick={() => navigate(`/booking?id=${property.id}`)}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-[0.98] mb-4 shadow-lg shadow-blue-100"
            >
              Reserve Now
            </button>
            <p className="text-center text-sm text-gray-500">
              You won't be charged yet
            </p>

            <div className="mt-6 pt-6 border-t space-y-3">
              <div className="flex justify-between font-bold text-lg">
                <span>Total before taxes</span>
                <span>₹{price}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ReviewSection propertyId={id} />
    </div>
  );
};

export default PropertyDetails;
