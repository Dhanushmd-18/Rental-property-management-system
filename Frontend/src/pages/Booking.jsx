import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Calendar,
  CreditCard,
  ShieldCheck,
  Star,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import api from "../api/axios";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const propertyId = searchParams.get("id");
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await api.get(`/properties/${propertyId}`);
        setProperty(response.data);
      } catch (err) {
        console.error("Error fetching property", err);
      } finally {
        setLoading(false);
      }
    };
    if (propertyId) fetchProperty();
  }, [propertyId]);

  const calculateTotal = () => {
    if (!dates.checkIn || !dates.checkOut || !property) return 0;
    const start = new Date(dates.checkIn);
    const end = new Date(dates.checkOut);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const price = property.price ?? property.pricePerNight;
    return days > 0 ? days * price : 0;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (calculateTotal() <= 0) return alert("Check-out must be after Check-in");

    setBookingLoading(true);
    try {
      const bookingRequest = {
        propertyId: property.id,
        startDate: dates.checkIn,
        endDate: dates.checkOut,
        totalPrice: calculateTotal(),
      };
      await api.post("/bookings", bookingRequest);
      alert("Booking successful! View your dashboard for details.");
      navigate("/dashboard");
    } catch (err) {
      alert(
        "Failed to book: " +
          (err.response?.data?.message || "Check backend connection"),
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  if (!property)
    return <div className="text-center py-20">Property not found.</div>;

  const price = property.price ?? property.pricePerNight;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Explore
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Booking Form */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="text-blue-600" /> Choose Your Dates
            </h2>
            <form
              onSubmit={handleBooking}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Check-in
                </label>
                <input
                  type="date"
                  required
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                  onChange={(e) =>
                    setDates({ ...dates, checkIn: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">
                  Check-out
                </label>
                <input
                  type="date"
                  required
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                  onChange={(e) =>
                    setDates({ ...dates, checkOut: e.target.value })
                  }
                />
              </div>

              <div className="md:col-span-2 pt-6">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl text-blue-800 text-sm mb-6">
                  <ShieldCheck size={20} />
                  <span>Secure payment processed after host confirmation.</span>
                </div>
                <button
                  disabled={bookingLoading}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {bookingLoading
                    ? "Processing..."
                    : `Confirm Booking • ₹${calculateTotal()}`}
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right: Property Preview */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden sticky top-24">
            <img
              src={property.imageUrl}
              alt={property.title}
              className="h-48 w-full object-cover"
            />
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-xl">{property.title}</h3>
                <span className="flex items-center text-sm font-bold bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg">
                  <Star size={14} fill="currentColor" className="mr-1" /> 4.9
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-4">{property.location}</p>

              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>₹{price} x Nights</span>
                  <span>₹{calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span>₹0.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t">
                  <span>Total (INR)</span>
                  <span>₹{calculateTotal()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
