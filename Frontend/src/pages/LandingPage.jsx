import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Crown,
  Filter,
  Home,
  LayoutDashboard,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Waves,
  Mountain,
  Gem,
  Mail,
  MapPinned,
  Phone,
  Globe,
  Send,
  Share2,
} from "lucide-react";
import api from "../api/axios.js";

const LandingPage = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const fetchProperties = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/properties");
      const data = Array.isArray(response.data) ? response.data : [];
      setProperties(data);
      setFilteredProperties(data);
    } catch (err) {
      const fallback = [
        {
          id: 1,
          title: "Skyline Apartment",
          price: 28000,
          location: "Hebbal, BLR",
          type: "APARTMENT",
          status: "Available",
          rating: 4.8,
          imageUrl:
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200",
        },
        {
          id: 2,
          title: "Greenwood Villa",
          price: 72000,
          location: "Yelahanka, BLR",
          type: "VILLA",
          status: "Occupied",
          rating: 4.9,
          imageUrl:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
        },
        {
          id: 3,
          title: "Ocean Breeze",
          price: 45000,
          location: "Goa, IN",
          type: "BEACH",
          status: "Available",
          rating: 4.7,
          imageUrl:
            "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200",
        },
        {
          id: 4,
          title: "Heritage Cabin",
          price: 18000,
          location: "Coorg, IN",
          type: "CABIN",
          status: "Available",
          rating: 4.6,
          imageUrl:
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
        },
      ];
      setProperties(fallback);
      setFilteredProperties(fallback);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  useEffect(() => {
    let result = properties;

    if (activeCategory !== "All") {
      result = result.filter((property) => {
        const type = property.type || property.propertyType || "";
        return type === activeCategory;
      });
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((property) => {
        const title = property.title || "";
        const location = property.location || "";
        return (
          title.toLowerCase().includes(query) ||
          location.toLowerCase().includes(query)
        );
      });
    }

    setFilteredProperties(result);
  }, [activeCategory, searchQuery, properties]);

  const heroStats = [
    {
      label: "Verified Listings",
      value: "1,200+",
      icon: <CheckCircle2 size={18} />,
    },
    {
      label: "Monthly Bookings",
      value: "8.4k",
      icon: <TrendingUp size={18} />,
    },
    { label: "Active Hosts", value: "420+", icon: <Crown size={18} /> },
  ];

  const benefits = [
    {
      title: "Automated property management",
      description:
        "Track listings, bookings, and favorites from one dashboard.",
      icon: <LayoutDashboard size={20} />,
    },
    {
      title: "Secure role-based access",
      description:
        "Guests, hosts, and admins follow clean authenticated flows.",
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "Fast discovery experience",
      description:
        "Search by location, browse curated categories, and reserve in seconds.",
      icon: <Search size={20} />,
    },
  ];

  const categories = [
    { id: "All", label: "All stays", icon: <Home size={18} /> },
    { id: "APARTMENT", label: "Apartments", icon: <Building2 size={18} /> },
    { id: "VILLA", label: "Villas", icon: <Crown size={18} /> },
    { id: "CABIN", label: "Cabins", icon: <Mountain size={18} /> },
    { id: "BEACH", label: "Beachfront", icon: <Waves size={18} /> },
    { id: "PG", label: "PG / Shared", icon: <Gem size={18} /> },
  ];

  const featuredProperties = filteredProperties.slice(0, 6);

  const formatPrice = (value) => {
    const price = Number(value || 0);
    return Number.isNaN(price) ? value : price.toLocaleString();
  };

  const getImageUrl = (property) =>
    property.imageUrl ||
    property.img ||
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200";

  const getType = (property) =>
    property.type || property.propertyType || "PROPERTY";

  const goToRoleDashboard = () => {
    if (role === "ADMIN") {
      navigate("/admin");
      return;
    }

    if (role === "SELLER") {
      navigate("/seller-dashboard");
      return;
    }

    if (role === "BUYER") {
      navigate("/buyer-dashboard");
      return;
    }

    navigate("/register");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #08111f 0%, #0b1424 58%, #0a1832 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-70">
          <div className="absolute left-10 top-28 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
          <div
            className="absolute inset-x-0 top-0 h-96"
            style={{
              background:
                "radial-gradient(circle at top, rgba(59,130,246,0.25), transparent 34%)",
            }}
          />
        </div>

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-lg shadow-black/20">
              <Home size={22} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/50">
                Rental property
              </p>
              <h1 className="text-xl font-black tracking-tight">RentEase</h1>
            </div>
          </button>

          <div className="hidden items-center gap-8 lg:flex">
            <a
              href="#features"
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              Features
            </a>
            <a
              href="#properties"
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              Properties
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/register")}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10"
            >
              Sign up
            </button>
            <button
              onClick={() => navigate("/register")}
              className="rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
            >
              List property
            </button>
          </div>
        </nav>

        <main className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-8 lg:pb-28 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <section className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur">
                <Sparkles size={16} className="text-blue-300" />
                Professional rental property management system
              </div>

              <h2 className="text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Manage rentals with a modern, reliable platform.
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                Centralize listings, bookings, favorites, and host workflows in
                one clean interface designed for property owners and guests.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => navigate("/register")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-semibold text-slate-950 shadow-2xl shadow-black/20 transition hover:-translate-y-0.5"
                >
                  Create account
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Start listing
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  Quick login
                </span>
                <button
                  onClick={() => navigate("/register")}
                  className="rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/16"
                >
                  Buyer Signup
                </button>
                <button
                  onClick={() => navigate("/register")}
                  className="rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/16"
                >
                  Seller Signup
                </button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200">
                      {stat.icon}
                    </div>
                    <p className="mt-4 text-3xl font-black tracking-tight text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-white/55">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            <aside className="relative">
              <div
                className="absolute inset-0 -z-10 rounded-4xl blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(59,130,246,0.22), rgba(34,211,238,0.08))",
                }}
              />
              <div className="overflow-hidden rounded-4xl border border-white/10 bg-white p-4 text-slate-950 shadow-[0_30px_100px_rgba(2,6,23,0.45)]">
                <div
                  className="relative overflow-hidden rounded-[26px] bg-slate-900 p-5 text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #0f172a 0%, #111827 45%, #1e3a8a 100%)",
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at top right, rgba(59,130,246,0.28), transparent 35%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                        Featured host dashboard
                      </p>
                      <h3 className="mt-2 text-2xl font-black">
                        Operational overview
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 text-blue-200">
                      <LayoutDashboard size={22} />
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                      <p className="text-sm text-white/60">Occupancy rate</p>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-4xl font-black">86%</span>
                        <span className="text-sm text-emerald-300">
                          +12% MoM
                        </span>
                      </div>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                      <p className="text-sm text-white/60">Revenue</p>
                      <div className="mt-4 flex items-end justify-between">
                        <span className="text-4xl font-black">$42k</span>
                        <span className="text-sm text-blue-200">
                          This month
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 rounded-3xl border border-white/10 bg-white/6 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-white/55">Next booking</p>
                        <p className="mt-1 font-semibold">Sunset Villa · Goa</p>
                      </div>
                      <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">
                        Confirmed
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <div className="mb-3 flex items-center gap-2 text-slate-700">
                      <Users size={18} className="text-blue-600" />
                      <span className="text-sm font-semibold">
                        Trusted by teams
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-500">
                      Built for property owners who want a more structured,
                      professional workflow.
                    </p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <div className="mb-3 flex items-center gap-2 text-slate-700">
                      <ShieldCheck size={18} className="text-blue-600" />
                      <span className="text-sm font-semibold">
                        Secure by default
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-500">
                      Protected routes, JWT auth, and role-aware access
                      throughout the app.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      <section id="features" className="bg-slate-50 py-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Core benefits
            </p>
            <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              A polished system for hosts and guests
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Everything is organized to feel more like a real product than a
              demo: clear hierarchy, confident colors, and useful content above
              the fold.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  {benefit.icon}
                </div>
                <h4 className="mt-5 text-xl font-bold text-slate-950">
                  {benefit.title}
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="bg-slate-50 pb-20 text-slate-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                Featured listings
              </p>
              <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Explore premium rentals
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Browse curated properties from the live backend or the fallback
                showcase while you develop.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <Search size={18} className="ml-2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by location or title"
                className="w-64 bg-transparent px-1 py-2 text-sm outline-none placeholder:text-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="mb-8 flex items-center gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category.id ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"}`}
              >
                {category.icon}
                {category.label}
              </button>
            ))}

            <button className="ml-auto hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 lg:inline-flex">
              <Filter size={16} /> Filters
            </button>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-3xl border border-slate-200 bg-white p-4"
                >
                  <div className="aspect-4/3 rounded-3xl bg-slate-200" />
                  <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredProperties.map((property) => {
                const type = getType(property);
                const price = property.price ?? property.pricePerNight;
                return (
                  <article
                    key={property.id}
                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="relative aspect-4/3 overflow-hidden">
                      <img
                        src={getImageUrl(property)}
                        alt={property.title || "Property"}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-900 backdrop-blur">
                        {type}
                      </div>
                      <div className="absolute right-4 top-4 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {property.status || "Verified"}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="text-lg font-bold text-slate-950">
                            {property.title}
                          </h4>
                          <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
                            <MapPin size={14} className="text-blue-600" />
                            {property.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700">
                          <Star
                            size={14}
                            className="fill-amber-500 text-amber-500"
                          />
                          {property.rating || 4.8}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <div>
                          <p className="text-2xl font-black text-slate-950">
                            ₹{formatPrice(price)}
                          </p>
                          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                            per night
                          </p>
                        </div>
                        <button
                          onClick={() => navigate(`/property/${property.id}`)}
                          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white transition hover:bg-blue-600"
                          aria-label={`View ${property.title}`}
                        >
                          <ArrowRight size={18} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <Home size={28} />
              </div>
              <h4 className="mt-5 text-2xl font-bold text-slate-950">
                No listings match your filters
              </h4>
              <p className="mt-3 text-slate-600">
                Try a different category or search term to discover more
                properties.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-6 rounded-2xl bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-20 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Built for clarity from first visit to booking
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The experience is structured so users understand the product
              immediately and hosts see the management value right away.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Discover",
                text: "Search live properties and curated categories.",
                icon: <Search size={18} />,
              },
              {
                title: "Reserve",
                text: "Move into booking with one authenticated flow.",
                icon: <CheckCircle2 size={18} />,
              },
              {
                title: "Manage",
                text: "Track listings and revenue from the dashboard.",
                icon: <LayoutDashboard size={18} />,
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  {step.icon}
                </div>
                <h4 className="mt-4 text-lg font-bold">{step.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-950 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-300">
              Ready to launch
            </p>
            <h3 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Bring your rental management flow into one professional system.
            </h3>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/register")}
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold transition hover:bg-white/10"
            >
              Create account
            </button>
            <button
              onClick={() => navigate("/register")}
              className="rounded-2xl bg-blue-500 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-400"
            >
              Get started
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-14 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-950">
                  <Home size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/45">
                    Rental property
                  </p>
                  <p className="text-xl font-black">RentEase</p>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
                A structured rental platform for discovering, booking, and
                managing high-quality properties.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
                Product
              </h4>
              <div className="mt-4 flex flex-col gap-3 text-sm text-white/70">
                <a href="#features" className="transition hover:text-white">
                  Features
                </a>
                <a href="#properties" className="transition hover:text-white">
                  Featured Listings
                </a>
                <button
                  onClick={() => navigate("/register")}
                  className="w-fit text-left transition hover:text-white"
                >
                  Create account
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
                Contact
              </h4>
              <div className="mt-4 space-y-3 text-sm text-white/70">
                <p className="flex items-center gap-2">
                  <Mail size={15} className="text-blue-300" />
                  support@rentease.app
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={15} className="text-blue-300" />
                  +91 98765 43210
                </p>
                <p className="flex items-center gap-2">
                  <MapPinned size={15} className="text-blue-300" />
                  Sringeri,karnataka, India
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
                Follow
              </h4>
              <div className="mt-4 flex items-center gap-3">
                {[Globe, Send, Share2].map((Icon, index) => (
                  <button
                    key={index}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                    aria-label="Social link"
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-white/65">
                Built with role-based authentication, secure routes, and modern
                property operations.
              </p>
            </div>
          </div>

          <div className="pt-6 text-xs uppercase tracking-[0.15em] text-white/45">
            © {new Date().getFullYear()} RentEase. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
