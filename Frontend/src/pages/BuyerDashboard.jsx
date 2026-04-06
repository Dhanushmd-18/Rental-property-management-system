import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Building2,
  Calendar,
  Clock,
  Heart,
  Loader2,
  MapPin,
  Tag,
  CheckCheck,
} from "lucide-react";
import api from "../api/axios";

const BuyerDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [latestProperties, setLatestProperties] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchLatestProperties = async () => {
      try {
        const propertiesRes = await api.get("/properties");
        const properties = Array.isArray(propertiesRes.data)
          ? propertiesRes.data
          : [];
        const sortedProperties = [...properties].sort(
          (a, b) => Number(b.id || 0) - Number(a.id || 0),
        );

        if (isMounted) {
          setLatestProperties(sortedProperties);
        }
      } catch (error) {
        console.error("Buyer latest properties load failed", error);
        if (isMounted) {
          setLatestProperties([]);
        }
      }
    };

    const loadBuyerData = async () => {
      if (!user?.id) return;

      try {
        const [bookingsRes, wishlistRes] = await Promise.all([
          api.get(`/bookings/user/${user.id}`),
          api.get("/wishlist"),
        ]);

        if (isMounted) {
          setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
          setWishlistItems(
            Array.isArray(wishlistRes.data) ? wishlistRes.data : [],
          );
        }

        await fetchLatestProperties();
      } catch (error) {
        console.error("Buyer dashboard load failed", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }

      try {
        const notificationsRes = await api.get("/notifications/me");
        setNotifications(
          Array.isArray(notificationsRes.data) ? notificationsRes.data : [],
        );
      } catch (error) {
        console.error("Buyer notifications load failed", error);
        setNotifications([]);
      }
    };

    loadBuyerData();

    const refreshInterval = setInterval(() => {
      fetchLatestProperties();
    }, 30000);

    return () => {
      isMounted = false;
      clearInterval(refreshInterval);
    };
  }, [user?.id]);

  const totals = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === "APPROVED").length;
    const pending = bookings.filter((b) => b.status === "PENDING").length;
    return {
      total: bookings.length,
      confirmed,
      pending,
      saved: wishlistItems.length,
    };
  }, [bookings, wishlistItems]);

  const unreadNotifications = notifications.filter(
    (notification) => !notification.readStatus,
  );

  const markNotificationAsRead = async (notificationId) => {
    try {
      const response = await api.put(`/notifications/${notificationId}/read`);
      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === notificationId ? response.data : notification,
        ),
      );
    } catch (error) {
      console.error("Failed to mark notification as read", error);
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
            Buyer Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">
            Welcome, {user?.name || user?.email}
          </h1>
          <p className="mt-2 text-slate-500">
            Track your bookings and saved properties in one place.
          </p>
        </div>
        <button
          onClick={() => navigate("/properties")}
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
        >
          Explore Properties
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Bookings</p>
          <p className="mt-2 text-3xl font-black text-slate-900">
            {totals.total}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Approved</p>
          <p className="mt-2 text-3xl font-black text-emerald-700">
            {totals.confirmed}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending</p>
          <p className="mt-2 text-3xl font-black text-amber-600">
            {totals.pending}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Wishlist</p>
          <p className="mt-2 text-3xl font-black text-blue-700">
            {totals.saved}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Booking reminders
            </p>
            <h2 className="mt-1 text-xl font-black text-slate-900">
              Upcoming checkout notifications
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <Bell size={16} /> {unreadNotifications.length} unread
          </div>
        </div>

        <div className="space-y-3">
          {notifications.length > 0 ? (
            notifications.slice(0, 3).map((notification) => (
              <div
                key={notification.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${notification.readStatus ? "border-white bg-white/70" : "border-blue-200 bg-white shadow-sm"}`}
              >
                <div>
                  <p className="font-bold text-slate-900">
                    {notification.title || "Reminder"}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {notification.message}
                  </p>
                </div>
                {!notification.readStatus ? (
                  <button
                    onClick={() => markNotificationAsRead(notification.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
                  >
                    <CheckCheck size={16} /> Mark read
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
                    <CheckCheck size={16} /> Read
                  </span>
                )}
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-blue-200 bg-white p-6 text-center text-slate-500">
              No booking reminders yet.
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Latest Seller Listings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Newly uploaded properties are shown here first.
              </p>
            </div>
            <button
              onClick={() => navigate("/properties")}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              View All
            </button>
          </div>

          {latestProperties.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {latestProperties.slice(0, 4).map((property) => (
                <article
                  key={property.id}
                  onClick={() => navigate(`/property/${property.id}`)}
                  className="cursor-pointer rounded-2xl border border-slate-100 p-4 transition hover:border-blue-200 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {property.title || "Property"}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {property.location || "Location"}
                      </p>
                    </div>
                    <Building2 className="text-slate-300" size={18} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-blue-700">
                    ₹{Number(property.price || 0).toLocaleString()} / night
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {property.type || property.propertyType || "Stay"}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
              No properties available right now.
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-3">
          <h2 className="text-xl font-black text-slate-900">Recent Trips</h2>
          <div className="mt-5 space-y-4">
            {bookings.slice(0, 5).map((booking) => (
              <article
                key={booking.id}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <h3 className="font-bold text-slate-900">
                  {booking.property?.title || "Property"}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={14} />{" "}
                  {booking.property?.location || "Location not available"}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <Calendar size={14} /> {booking.startDate} to{" "}
                  {booking.endDate}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <Tag size={14} /> ₹{booking.totalPrice}
                </p>
                <span className="mt-3 inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                  {booking.status}
                </span>
              </article>
            ))}
            {bookings.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
                No bookings yet.
              </div>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-xl font-black text-slate-900">
            Saved Properties
          </h2>
          <div className="mt-5 space-y-3">
            {wishlistItems.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-slate-100 p-3"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {item.property?.title || "Property"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {item.property?.location || "Location"}
                  </p>
                </div>
                <Heart
                  size={16}
                  className="text-rose-500"
                  fill="currentColor"
                />
              </div>
            ))}
            {wishlistItems.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
                Wishlist is empty.
              </div>
            )}
          </div>
          <button
            onClick={() => navigate("/wishlist")}
            className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Open Wishlist
          </button>
        </section>
      </div>
    </div>
  );
};

export default BuyerDashboard;
