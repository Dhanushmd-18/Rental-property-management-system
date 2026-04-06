import React, { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  LogIn,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CircleCheckBig,
  Home,
} from "lucide-react";
import api from "../api/axios";

const PROFILE_STORE_KEY = "rentease_profile_overrides";

const readProfileOverrides = () => {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_STORE_KEY) || "{}");
  } catch {
    return {};
  }
};

const getProfileKey = (user) => String(user?.id || user?.email || "");

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const loginRoleHint = (searchParams.get("role") || "").toUpperCase();
  const isBuyerHint = loginRoleHint === "BUYER";
  const isSellerHint = loginRoleHint === "SELLER";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Matches your Backend: @PostMapping("/auth/login")
      const response = await api.post("/auth/login", { email, password });

      // Save JWT and User Info
      localStorage.setItem("token", response.data.token);

      const userData = response.data.user || {};
      const profileOverrides = readProfileOverrides();
      const profileKey = getProfileKey(userData);
      const mergedUser = {
        ...userData,
        ...(profileOverrides[profileKey] || {}),
      };

      localStorage.setItem("user", JSON.stringify(mergedUser));

      const role = mergedUser?.role;

      if (role === "ADMIN") {
        navigate("/admin");
      } else if (role === "SELLER") {
        navigate("/seller-dashboard");
      } else {
        navigate("/buyer-dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] relative overflow-hidden bg-slate-950 px-4 py-10 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-8">
      <div className="absolute inset-0 opacity-70">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute left-0 top-1/3 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative z-20 self-start sm:ml-2 lg:ml-6">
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
      </div>

      <div className="relative grid w-full max-w-7xl overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-170 flex-col justify-between overflow-hidden bg-linear-to-br from-blue-600 via-slate-900 to-slate-950 p-10 text-white lg:flex">
          <div className="absolute inset-0 opacity-25">
            <div className="absolute right-10 top-10 h-36 w-36 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute bottom-16 left-6 h-44 w-44 rounded-full bg-cyan-300/20 blur-2xl" />
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/15">
              <LogIn size={24} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">
                RentEase
              </p>
              <h1 className="text-2xl font-black tracking-tight">
                Secure access
              </h1>
            </div>
          </div>

          <div className="relative z-10 max-w-md">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
              <Sparkles size={16} />
              Premium rental dashboard
            </div>
            <h2 className="text-5xl font-black leading-[1.05] tracking-tight">
              Sign in to manage bookings, listings, and favorites.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/70">
              A cleaner, faster rental experience with one secure login for
              guests and hosts.
            </p>
          </div>

          <div className="relative z-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                <CircleCheckBig size={20} />
              </div>
              <p className="text-sm font-semibold text-white">JWT secured</p>
              <p className="mt-1 text-sm text-white/60">
                Protected requests stay authenticated across the app.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-400/15 text-blue-200">
                <ShieldCheck size={20} />
              </div>
              <p className="text-sm font-semibold text-white">
                Role-based flow
              </p>
              <p className="mt-1 text-sm text-white/60">
                Buyer, seller, and admin journeys stay separated.
              </p>
            </div>
          </div>
        </div>

        <div className="relative bg-white/95 p-6 sm:p-10 lg:p-12">
          <div className="mx-auto flex max-w-md flex-col justify-center min-h-155">
            <div className="mb-8 lg:hidden">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Sparkles size={16} />
                RentEase secure login
              </div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to continue to your properties, bookings, and wishlist.
              </p>
            </div>

            <div className="hidden lg:block mb-8">
              <h2 className="text-4xl font-black tracking-tight text-slate-950">
                Welcome back
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-500">
                Sign in to continue to your properties, bookings, and wishlist.
              </p>
            </div>

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">
                {error}
              </div>
            )}

            {(isBuyerHint || isSellerHint) && (
              <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
                You are signing in as a {isBuyerHint ? "Buyer" : "Seller"}.
                After login, you will be redirected to your own dashboard.
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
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
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <span className="text-xs font-medium text-slate-400">
                    At least 6 characters
                  </span>
                </div>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 font-semibold text-white shadow-[0_20px_50px_rgba(15,23,42,0.35)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-blue-700 hover:text-blue-800 hover:underline"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
