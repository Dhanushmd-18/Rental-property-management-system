import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  PlusCircle,
  Heart,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Moon,
  Sun,
} from "lucide-react";

const Navbar = ({ theme = "light", onToggleTheme }) => {
  const navigate = useNavigate();

  // ✅ FIX 1: safer token check
  const token = localStorage.getItem("token") !== null;

  // ✅ FIX 2: safe user parsing (no crash)
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const role = user?.role;
  const dashboardPath =
    role === "ADMIN"
      ? "/admin"
      : role === "SELLER"
        ? "/seller-dashboard"
        : "/buyer-dashboard";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login"); // ✅ FIX 3: correct redirect
  };

  return (
    <nav
      className={`sticky top-0 z-50 border-b px-6 py-4 backdrop-blur-md transition-colors ${
        theme === "dark"
          ? "border-slate-700 bg-slate-900/80"
          : "border-gray-100 bg-white/80"
      }`}
    >
      <div className="max-w-350 mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link
          to={token ? "/properties" : "/login"}
          className="flex items-center gap-3 text-left transition hover:opacity-80"
        >
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm ${
              theme === "dark"
                ? "bg-white text-slate-950"
                : "bg-slate-900 text-white"
            }`}
          >
            <Home size={22} />
          </div>
          <div>
            <p
              className={`text-[10px] uppercase tracking-[0.35em] ${
                theme === "dark" ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Rental property
            </p>
            <h1
              className={`text-xl font-black tracking-tight ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              RentEase
            </h1>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          {token ? (
            <>
              <Link
                to="/properties"
                className={`font-medium transition ${
                  theme === "dark"
                    ? "text-slate-200 hover:text-blue-400"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Explore
              </Link>

              {role === "BUYER" && (
                <Link
                  to="/wishlist"
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Heart size={22} />
                </Link>
              )}

              <Link
                to={dashboardPath}
                className="text-gray-400 hover:text-blue-600 transition"
              >
                <LayoutDashboard size={22} />
              </Link>

              {role === "ADMIN" && (
                <Link
                  to="/admin"
                  className="text-gray-400 hover:text-slate-950 transition"
                >
                  <ShieldCheck size={22} />
                </Link>
              )}

              {(role === "SELLER" || role === "ADMIN") && (
                <Link
                  to="/add-property"
                  className="hidden md:flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold hover:bg-blue-100 transition border border-blue-100"
                >
                  <PlusCircle size={18} />
                  <span>List Property</span>
                </Link>
              )}

              <div className="h-8 w-px bg-gray-200 mx-2"></div>

              <button
                onClick={onToggleTheme}
                className={`rounded-full p-2 transition ${
                  theme === "dark"
                    ? "bg-slate-800 text-amber-300 hover:bg-slate-700"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-3 rounded-xl px-2 py-1 transition hover:bg-slate-100"
                  title="Open profile"
                >
                  <span className="text-sm font-semibold text-gray-700 hidden sm:block">
                    {user?.fullName || user?.name || user?.email}
                  </span>

                  {role === "ADMIN" && (
                    <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-700">
                      Admin
                    </span>
                  )}

                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="Profile"
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center">
                      {(user?.fullName || user?.name || "U")[0].toUpperCase()}
                    </div>
                  )}
                </button>

                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
