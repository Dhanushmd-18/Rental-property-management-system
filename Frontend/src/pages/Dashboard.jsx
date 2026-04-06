import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Home,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";
import api from "../api/axios";

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [myProperties, setMyProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const bookingRes = await api.get(`/bookings/user/${user.id}`);
        setBookings(bookingRes.data);

        if (user.role === "SELLER" || user.role === "ADMIN") {
          const propertyRes = await api.get(`/properties/owner/${user.id}`);
          setMyProperties(propertyRes.data);
        }
      } catch (err) {
        console.error("Dashboard Load Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user.id, user.role]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-100 text-green-700 border-green-200";
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "REJECTED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
          <LayoutDashboard size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user.name || user.fullName}
          </h1>
          <p className="text-gray-500">
            Manage your bookings and property listings here.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Booking History (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="text-blue-600" size={20} /> Your Recent
            Bookings
          </h2>

          {bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 bg-gray-100 rounded-xl overflow-hidden">
                      <img
                        src={
                          booking.property?.imageUrl || booking.propertyImageUrl
                        }
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {booking.property?.title || booking.propertyName}
                      </h4>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock size={14} /> {booking.startDate} to{" "}
                        {booking.endDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6">
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Total Price</p>
                      <p className="font-bold text-gray-900">
                        ${booking.totalPrice}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusStyle(booking.status)}`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 border-2 border-dashed rounded-3xl py-12 text-center text-gray-400">
              No bookings found. Start exploring!
            </div>
          )}
        </div>

        {/* Right: Quick Stats & Mini Wishlist placeholder */}
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-6 text-white shadow-xl">
            <h3 className="text-lg font-bold mb-4">Account Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">
                  Bookings
                </p>
                <p className="text-2xl font-black">{bookings.length}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl">
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">
                  Saved
                </p>
                <p className="text-2xl font-black">
                  {myProperties.length || 0}
                </p>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-blue-600 rounded-xl font-bold text-sm hover:bg-blue-500 transition">
              Edit Profile
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
              Recent Alerts <CheckCircle size={18} className="text-green-500" />
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3 text-sm">
                <div className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 shrink-0"></div>
                <p className="text-gray-600">
                  Your booking for <b>Sunset Villa</b> was approved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
