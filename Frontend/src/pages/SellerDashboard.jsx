import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  CalendarRange,
  CheckCircle2,
  XCircle,
  Loader2,
  PlusCircle,
  Wallet,
} from "lucide-react";
import api from "../api/axios";

const SellerDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    const loadSellerData = async () => {
      if (!user?.id) return;

      try {
        const [propertiesRes, bookingsRes] = await Promise.all([
          api.get(`/properties/owner/${user.id}`),
          api.get("/bookings"),
        ]);

        const myProperties = Array.isArray(propertiesRes.data)
          ? propertiesRes.data
          : [];
        setProperties(myProperties);

        const allBookings = Array.isArray(bookingsRes.data)
          ? bookingsRes.data
          : [];
        const ownerId = user.id;
        const myBookingRows = allBookings.filter((booking) => {
          const propertyOwnerId = booking?.property?.owner?.id;
          return propertyOwnerId === ownerId;
        });
        setBookings(myBookingRows);
      } catch (error) {
        console.error("Seller dashboard load failed", error);
      } finally {
        setLoading(false);
      }
    };

    loadSellerData();
  }, [user?.id]);

  const metrics = useMemo(() => {
    const totalRevenue = bookings
      .filter((b) => b.status === "APPROVED")
      .reduce((sum, booking) => sum + Number(booking.totalPrice || 0), 0);

    return {
      properties: properties.length,
      bookings: bookings.length,
      pending: bookings.filter((b) => b.status === "PENDING").length,
      revenue: totalRevenue,
    };
  }, [properties, bookings]);

  const updateBookingStatus = async (bookingId, status) => {
    setActionLoading((prev) => ({ ...prev, [`booking-${bookingId}`]: true }));

    try {
      const response = await api.put(`/bookings/${bookingId}?status=${status}`);
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId ? response.data : booking,
        ),
      );
    } catch (error) {
      alert("Failed to update booking status");
    } finally {
      setActionLoading((prev) => ({
        ...prev,
        [`booking-${bookingId}`]: false,
      }));
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={38} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Seller Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">
            Hello, {user?.name || user?.email}
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your listings and booking performance.
          </p>
        </div>
        <button
          onClick={() => navigate("/add-property")}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
        >
          <PlusCircle size={16} /> Add Property
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">My Properties</p>
          <p className="mt-2 text-3xl font-black text-slate-900">
            {metrics.properties}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Bookings</p>
          <p className="mt-2 text-3xl font-black text-blue-700">
            {metrics.bookings}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending Requests</p>
          <p className="mt-2 text-3xl font-black text-amber-600">
            {metrics.pending}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Revenue (Approved)</p>
          <p className="mt-2 text-3xl font-black text-emerald-700">
            ₹{metrics.revenue.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-3">
          <h2 className="text-xl font-black text-slate-900">My Listings</h2>
          <div className="mt-5 space-y-4">
            {properties.slice(0, 8).map((property) => (
              <article
                key={property.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 p-4"
              >
                <div>
                  <h3 className="font-bold text-slate-900">{property.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {property.location}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    ₹{Number(property.price || 0).toLocaleString()} / night
                  </p>
                </div>
                <Building2 className="text-slate-300" size={20} />
              </article>
            ))}
            {properties.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
                No property listed yet.
              </div>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-xl font-black text-slate-900">
            Latest Booking Activity
          </h2>
          <div className="mt-5 space-y-3">
            {bookings.slice(0, 6).map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-slate-100 p-3"
              >
                <p className="font-semibold text-slate-900">
                  {booking.property?.title || "Property"}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {booking.buyer?.name || booking.buyer?.email || "Buyer"}
                </p>
                <p className="mt-1 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  <CalendarRange size={14} /> {booking.status}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() => updateBookingStatus(booking.id, "APPROVED")}
                    disabled={
                      actionLoading[`booking-${booking.id}`] ||
                      booking.status === "APPROVED"
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <CheckCircle2 size={14} />
                    Confirm
                  </button>
                  <button
                    onClick={() => updateBookingStatus(booking.id, "REJECTED")}
                    disabled={
                      actionLoading[`booking-${booking.id}`] ||
                      booking.status === "REJECTED"
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <XCircle size={14} />
                    Cancel
                  </button>
                </div>
              </div>
            ))}
            {bookings.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
                No booking activity yet.
              </div>
            )}
          </div>
          <button
            onClick={() => navigate("/add-property")}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Wallet size={16} /> Add More Listings
          </button>
        </section>
      </div>
    </div>
  );
};

export default SellerDashboard;
