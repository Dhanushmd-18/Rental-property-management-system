import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CircleCheckBig,
  Eye,
  EyeOff,
  Home,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  UserPlus,
} from "lucide-react";
import api from "../api/axios.js";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "BUYER",
  });

  const [errors, setErrors] = useState({});

  const roleCards = [
    {
      id: "BUYER",
      label: "Book stays",
      title: "Guest / Buyer",
      description:
        "Browse properties, save favorites, and make bookings with a clean guest experience.",
      icon: <Home size={18} />,
      accent: "from-blue-500 to-cyan-400",
      points: [
        "Search and book properties",
        "Save wishlist items",
        "Track bookings in profile",
      ],
    },
    {
      id: "SELLER",
      label: "List property",
      title: "Host / Seller",
      description:
        "Publish listings, manage property details, and review booking activity from the dashboard.",
      icon: <Building2 size={18} />,
      accent: "from-slate-900 to-slate-700",
      points: [
        "Add and manage listings",
        "Review booking requests",
        "Grow your rental business",
      ],
    },
  ];

  const selectedRoleCard =
    roleCards.find((card) => card.id === formData.role) || roleCards[0];

  const validateForm = () => {
    let newErrors = {};
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirm = "Passwords do not match";
    if (!formData.name) newErrors.name = "Full name is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Matches @PostMapping("/auth/register") in Spring Boot
      const { confirmPassword, ...registerData } = formData;
      const response = await api.post("/auth/register", registerData);

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }
      if (response.data?.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      alert("Registration Successful! Please log in.");

      const targetRole = response.data?.user?.role || formData.role;
      if (targetRole === "ADMIN") {
        navigate("/admin");
      } else if (targetRole === "SELLER") {
        navigate("/seller-dashboard");
      } else {
        navigate("/buyer-dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all";

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-152 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.30),transparent_35%)]" />

      <nav className="relative z-10 mx-auto mb-8 flex max-w-6xl items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left transition hover:opacity-80"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-lg shadow-black/20">
            <Home size={22} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">
              Rental property
            </p>
            <h1 className="text-xl font-black tracking-tight text-white">
              RentEase
            </h1>
          </div>
        </button>
      </nav>

      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden min-h-190 overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-blue-600 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute left-8 top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="absolute bottom-16 right-12 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/15">
              <UserPlus size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">
                RentEase onboarding
              </p>
              <h2 className="text-2xl font-black tracking-tight">
                Create your account
              </h2>
            </div>
          </div>

          <div className="relative z-10 max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
              <Sparkles size={16} />
              Role-based registration
            </div>
            <h3 className="text-5xl font-black leading-[1.05] tracking-tight">
              A clean start for guests and hosts.
            </h3>
            <p className="mt-5 max-w-lg text-base leading-8 text-white/70">
              Choose the path that fits your workflow, then sign up with a
              secure, modern registration experience.
            </p>
          </div>

          <div className="relative z-10 grid gap-4 sm:grid-cols-2">
            {[
              "Guided onboarding for each role",
              "Separate guest and host journeys",
              "JWT-secured backend integration",
              "Prepared for future admin features",
            ].map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-xl"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <CircleCheckBig size={20} />
                </div>
                <p className="text-sm font-medium text-white/80">{item}</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 text-xs text-white/45">
            © 2026 RentEase Inc. All rights reserved.
          </div>
        </section>

        <section className="bg-white/95 p-6 sm:p-10 lg:p-12">
          <div className="mx-auto flex min-h-175 max-w-xl flex-col justify-center">
            <div className="mb-8 lg:hidden">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Sparkles size={16} />
                Role-based registration
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Choose how you want to use the platform, then finish setup in
                seconds.
              </p>
            </div>

            <div className="hidden lg:block mb-8">
              <h2 className="text-4xl font-black tracking-tight text-slate-950">
                Create your account
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Choose how you want to use the platform, then finish setup in
                seconds.
              </p>
            </div>

            <div className="mb-8 grid gap-4 md:grid-cols-2">
              {roleCards.map((card) => {
                const selected = formData.role === card.id;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: card.id })}
                    className={`group rounded-3xl border p-5 text-left transition-all duration-300 ${selected ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-100" : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"}`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br ${card.accent} text-white shadow-md`}
                    >
                      {card.icon}
                    </div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                      {card.label}
                    </p>
                    <h3 className="mt-2 text-lg font-black text-slate-950">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {card.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      {card.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <BadgeCheck
                            size={15}
                            className={
                              selected ? "text-blue-600" : "text-slate-400"
                            }
                          />
                          {point}
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-900 shadow-sm">
                  {selectedRoleCard.icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                    Selected role
                  </p>
                  <h3 className="text-lg font-bold text-slate-950">
                    {selectedRoleCard.title}
                  </h3>
                </div>
              </div>
            </div>

            {errors.name || errors.password || errors.confirm ? (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                Please check the highlighted fields and try again.
              </div>
            ) : null}

            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="text"
                    required
                    className={`${inputStyle} bg-slate-50 pl-11`}
                    placeholder="Your full name"
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="email"
                    required
                    autoComplete="new-password"
                    className={`${inputStyle} bg-slate-50 pl-11`}
                    placeholder="name@example.com"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    className={`${inputStyle} bg-slate-50 pl-11 pr-12`}
                    placeholder="Create a password"
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <ShieldCheck
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="password"
                    required
                    autoComplete="new-password"
                    className={`${inputStyle} bg-slate-50 pl-11`}
                    placeholder="Confirm your password"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                </div>
                {errors.confirm && (
                  <p className="mt-1 text-xs text-red-500">{errors.confirm}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 font-semibold text-white shadow-[0_20px_50px_rgba(15,23,42,0.25)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-blue-700 hover:text-blue-800 hover:underline"
              >
                Sign in
              </Link>
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link
                to="/login?role=BUYER"
                className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-blue-700 transition hover:bg-blue-100"
              >
                Login as Buyer
              </Link>
              <Link
                to="/login?role=SELLER"
                className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-700 transition hover:bg-slate-200"
              >
                Login as Seller
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
