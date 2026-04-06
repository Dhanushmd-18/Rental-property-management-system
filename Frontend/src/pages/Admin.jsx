import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  Filter,
  LayoutDashboard,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  UserRound,
  Users,
  Wallet,
  Home,
  CalendarDays,
} from "lucide-react";
import api from "../api/axios";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [usersRes, propertiesRes, bookingsRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/properties"),
        api.get("/admin/bookings"),
      ]);

      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setProperties(
        Array.isArray(propertiesRes.data) ? propertiesRes.data : [],
      );
      setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
    } catch (error) {
      console.error("Failed to load admin data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const stats = useMemo(() => {
    const buyers = users.filter((user) => user.role === "BUYER").length;
    const sellers = users.filter((user) => user.role === "SELLER").length;
    const admins = users.filter((user) => user.role === "ADMIN").length;
    const pendingBookings = bookings.filter(
      (booking) => booking.status === "PENDING",
    ).length;

    return [
      {
        label: "Total Users",
        value: users.length,
        icon: <Users size={18} />,
        tone: "blue",
      },
      {
        label: "Properties",
        value: properties.length,
        icon: <Building2 size={18} />,
        tone: "slate",
      },
      {
        label: "Bookings",
        value: bookings.length,
        icon: <CalendarDays size={18} />,
        tone: "emerald",
      },
      {
        label: "Pending",
        value: pendingBookings,
        icon: <Clock3 size={18} />,
        tone: "amber",
      },
      {
        label: "Buyers",
        value: buyers,
        icon: <Home size={18} />,
        tone: "cyan",
      },
      {
        label: "Sellers",
        value: sellers,
        icon: <Wallet size={18} />,
        tone: "violet",
      },
      {
        label: "Admins",
        value: admins,
        icon: <ShieldCheck size={18} />,
        tone: "rose",
      },
    ];
  }, [users, properties, bookings]);

  const overviewCards = useMemo(() => {
    const confirmedBookings = bookings.filter(
      (booking) => booking.status === "APPROVED",
    ).length;
    const cancelledBookings = bookings.filter(
      (booking) => booking.status === "REJECTED",
    ).length;
    const occupancyRate = bookings.length
      ? Math.round((confirmedBookings / bookings.length) * 100)
      : 0;

    return [
      {
        label: "Occupancy rate",
        value: `${occupancyRate}%`,
        helper: `${confirmedBookings} confirmed bookings`,
      },
      {
        label: "Cancellation rate",
        value: `${bookings.length ? Math.round((cancelledBookings / bookings.length) * 100) : 0}%`,
        helper: `${cancelledBookings} cancelled bookings`,
      },
      {
        label: "Active inventory",
        value: `${properties.length}`,
        helper: "Live properties in the system",
      },
    ];
  }, [bookings, properties]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return users;

    return users.filter((user) => {
      const name = user.name || "";
      const email = user.email || "";
      const role = user.role || "";
      return (
        name.toLowerCase().includes(query) ||
        email.toLowerCase().includes(query) ||
        role.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, users]);

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return properties;

    return properties.filter((property) => {
      const title = property.title || "";
      const location = property.location || "";
      const type = property.type || property.propertyType || "";
      return (
        title.toLowerCase().includes(query) ||
        location.toLowerCase().includes(query) ||
        type.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, properties]);

  const filteredBookings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return bookings;

    return bookings.filter((booking) => {
      const title = booking.property?.title || booking.propertyName || "";
      const status = booking.status || "";
      return (
        title.toLowerCase().includes(query) ||
        status.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, bookings]);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setActionLoading((prev) => ({ ...prev, [`user-${id}`]: true }));
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (error) {
      alert("Failed to delete user");
    } finally {
      setActionLoading((prev) => ({ ...prev, [`user-${id}`]: false }));
    }
  };

  const deleteProperty = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    setActionLoading((prev) => ({ ...prev, [`property-${id}`]: true }));
    try {
      await api.delete(`/admin/properties/${id}`);
      setProperties((prev) => prev.filter((property) => property.id !== id));
    } catch (error) {
      alert("Failed to delete property");
    } finally {
      setActionLoading((prev) => ({ ...prev, [`property-${id}`]: false }));
    }
  };

  const updateBookingStatus = async (id, status) => {
    setActionLoading((prev) => ({ ...prev, [`booking-${id}`]: true }));
    try {
      const response = await api.put(`/admin/bookings/${id}?status=${status}`);
      setBookings((prev) =>
        prev.map((booking) => (booking.id === id ? response.data : booking)),
      );
    } catch (error) {
      alert("Failed to update booking");
    } finally {
      setActionLoading((prev) => ({ ...prev, [`booking-${id}`]: false }));
    }
  };

  const statTone = {
    blue: "from-blue-500 to-cyan-400",
    slate: "from-slate-900 to-slate-700",
    emerald: "from-emerald-500 to-teal-400",
    amber: "from-amber-500 to-orange-400",
    cyan: "from-cyan-500 to-blue-500",
    violet: "from-violet-500 to-fuchsia-400",
    rose: "from-rose-500 to-pink-400",
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 text-white">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
          <RefreshCw className="animate-spin text-blue-300" size={20} />
          Loading admin workspace...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-950 text-white">
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#08111f_0%,#0b1424_55%,#f8fafc_55%,#f8fafc_100%)]">
        <div className="absolute inset-0 pointer-events-none opacity-60">
          <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        <main className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur">
                <ShieldCheck size={16} className="text-blue-300" />
                Admin control center
              </div>
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl">
                Manage users, properties, and bookings from one command center.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                A focused admin dashboard built directly on the backend admin
                API. Monitor the platform, moderate content, and keep the system
                healthy.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={loadAdminData}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                <RefreshCw size={18} />
                Refresh data
              </button>
              <div className="inline-flex items-center gap-2 rounded-2xl bg-blue-500 px-5 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/30">
                <LayoutDashboard size={18} />
                Live admin panel
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-7">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur xl:col-span-1"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br ${statTone[stat.tone]} text-white shadow-md`}
                >
                  {stat.icon}
                </div>
                <p className="mt-4 text-3xl font-black tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/55">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-4xl border border-white/10 bg-white p-6 text-slate-950 shadow-[0_30px_100px_rgba(2,6,23,0.35)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                  Workspace search
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
                  Search records before taking action
                </h2>
              </div>
              <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 lg:w-auto">
                <Search size={18} className="ml-1 text-slate-400" />
                <input
                  type="text"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  placeholder="Search users, properties, or bookings"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { id: "overview", label: "Overview" },
              { id: "users", label: "Users" },
              { id: "properties", label: "Properties" },
              { id: "bookings", label: "Bookings" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeTab === tab.id ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="mt-8 grid gap-6 xl:grid-cols-3">
              <section className="rounded-4xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                      Quick insight
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Platform performance at a glance
                    </h3>
                  </div>
                  <Filter className="text-slate-300" size={20} />
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {overviewCards.map((card) => (
                    <div
                      key={card.label}
                      className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                        {card.label}
                      </p>
                      <p className="mt-3 text-3xl font-black text-slate-950">
                        {card.value}
                      </p>
                      <p className="mt-2 text-sm text-slate-500">
                        {card.helper}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-4xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                      Status mix
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Bookings overview
                    </h3>
                  </div>
                  <CalendarDays className="text-slate-300" size={20} />
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    {
                      label: "Approved",
                      value: bookings.filter(
                        (booking) => booking.status === "APPROVED",
                      ).length,
                      tone: "bg-emerald-500",
                    },
                    {
                      label: "Pending",
                      value: bookings.filter(
                        (booking) => booking.status === "PENDING",
                      ).length,
                      tone: "bg-amber-500",
                    },
                    {
                      label: "Rejected",
                      value: bookings.filter(
                        (booking) => booking.status === "REJECTED",
                      ).length,
                      tone: "bg-red-500",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-600">
                        <span>{item.label}</span>
                        <span>{item.value}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full ${item.tone}`}
                          style={{
                            width: `${bookings.length ? Math.max(10, Math.round((item.value / bookings.length) * 100)) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {(activeTab === "overview" || activeTab === "users") && (
            <div className="mt-8 grid gap-8 xl:grid-cols-3">
              <section className="rounded-4xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm xl:col-span-2">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                      Users
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Registered accounts
                    </h3>
                  </div>
                  <Users className="text-slate-300" size={20} />
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200">
                  <div className="max-h-105 overflow-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                      <thead className="sticky top-0 bg-slate-50 text-slate-500">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Name</th>
                          <th className="px-4 py-3 font-semibold">Email</th>
                          <th className="px-4 py-3 font-semibold">Role</th>
                          <th className="px-4 py-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="hover:bg-slate-50">
                            <td className="px-4 py-4 font-semibold text-slate-900">
                              {user.name}
                            </td>
                            <td className="px-4 py-4 text-slate-600">
                              {user.email}
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] ${user.role === "ADMIN" ? "bg-slate-100 text-slate-700" : user.role === "SELLER" ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"}`}
                              >
                                {user.role}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <button
                                onClick={() => deleteUser(user.id)}
                                disabled={actionLoading[`user-${user.id}`]}
                                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                              >
                                <Trash2 size={14} />
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                        {filteredUsers.length === 0 && (
                          <tr>
                            <td
                              colSpan={4}
                              className="px-4 py-10 text-center text-slate-400"
                            >
                              No users found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section className="rounded-4xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                      Properties
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Listing moderation
                    </h3>
                  </div>
                  <Building2 className="text-slate-300" size={20} />
                </div>

                <div className="space-y-4">
                  {filteredProperties.map((property) => (
                    <div
                      key={property.id}
                      className="rounded-3xl border border-slate-200 p-4 transition hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-bold text-slate-950">
                            {property.title}
                          </h4>
                          <p className="mt-1 text-sm text-slate-500">
                            {property.location}
                          </p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-600">
                          {property.type || property.propertyType || "PROPERTY"}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-lg font-black text-slate-900">
                          ₹{property.price ?? 0}
                        </p>
                        <button
                          onClick={() => deleteProperty(property.id)}
                          disabled={actionLoading[`property-${property.id}`]}
                          className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredProperties.length === 0 && (
                    <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-400">
                      No properties found.
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {activeTab === "bookings" && (
            <div className="mt-8 grid gap-8 xl:grid-cols-3">
              <section className="rounded-4xl border border-slate-200 bg-white p-6 text-slate-950 shadow-sm xl:col-span-3">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                      Bookings
                    </p>
                    <h3 className="mt-1 text-xl font-black">Status control</h3>
                  </div>
                  <CalendarDays className="text-slate-300" size={20} />
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200">
                  <div className="max-h-105 overflow-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                      <thead className="sticky top-0 bg-slate-50 text-slate-500">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Property</th>
                          <th className="px-4 py-3 font-semibold">Guest</th>
                          <th className="px-4 py-3 font-semibold">Dates</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                          <th className="px-4 py-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredBookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-slate-50">
                            <td className="px-4 py-4 font-semibold text-slate-900">
                              {booking.property?.title ||
                                booking.propertyName ||
                                "Property"}
                            </td>
                            <td className="px-4 py-4 text-slate-600">
                              {booking.buyer?.name ||
                                booking.userName ||
                                "Guest"}
                            </td>
                            <td className="px-4 py-4 text-slate-600">
                              {booking.startDate} - {booking.endDate}
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] ${booking.status === "APPROVED" ? "bg-emerald-50 text-emerald-700" : booking.status === "REJECTED" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"}`}
                              >
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex flex-wrap gap-2">
                                <button
                                  onClick={() =>
                                    updateBookingStatus(booking.id, "APPROVED")
                                  }
                                  disabled={
                                    actionLoading[`booking-${booking.id}`]
                                  }
                                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-60"
                                >
                                  <CheckCircle2 size={14} />
                                  Confirm
                                </button>
                                <button
                                  onClick={() =>
                                    updateBookingStatus(booking.id, "REJECTED")
                                  }
                                  disabled={
                                    actionLoading[`booking-${booking.id}`]
                                  }
                                  className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
                                >
                                  <AlertCircle size={14} />
                                  Cancel
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {filteredBookings.length === 0 && (
                          <tr>
                            <td
                              colSpan={5}
                              className="px-4 py-10 text-center text-slate-400"
                            >
                              No bookings found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
