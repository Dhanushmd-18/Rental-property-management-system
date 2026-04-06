import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import BuyerDashboard from "./pages/BuyerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import Properties from "./pages/Properties";
import AddProperty from "./pages/AddProperty";
import Booking from "./pages/Booking";
import PropertyDetails from "./pages/PropertyDetails";
import Wishlist from "./pages/WishList";
import Profile from "./pages/Profile";
import LandingPage from "./pages/LandingPage";
import Admin from "./pages/Admin";

// --- Protected Route Helper ---
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (user?.role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const SellerRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (user?.role !== "SELLER") {
    return <Navigate to="/buyer-dashboard" replace />;
  }

  return children;
};

const BuyerRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (user?.role !== "BUYER") {
    if (user?.role === "SELLER") {
      return <Navigate to="/seller-dashboard" replace />;
    }

    return <Navigate to="/admin" replace />;
  }

  return children;
};

function AppLayout() {
  const location = useLocation();
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      return;
    }

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/register" ||
    location.pathname === "/login";

  return (
    <>
      {!hideNavbar && <Navbar theme={theme} onToggleTheme={toggleTheme} />}

      <div className="min-h-screen app-shell-bg app-shell-text transition-colors duration-300">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Public Property View */}
          <Route path="/property/:id" element={<PropertyDetails />} />

          {/* Protected Routes */}
          <Route
            path="/seller-dashboard"
            element={
              <SellerRoute>
                <SellerDashboard />
              </SellerRoute>
            }
          />

          <Route
            path="/buyer-dashboard"
            element={
              <BuyerRoute>
                <BuyerDashboard />
              </BuyerRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Navigate
                  to={
                    JSON.parse(localStorage.getItem("user") || "null")?.role ===
                    "SELLER"
                      ? "/seller-dashboard"
                      : "/buyer-dashboard"
                  }
                  replace
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />

          <Route
            path="/properties"
            element={
              <ProtectedRoute>
                <Properties />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-property"
            element={
              <SellerRoute>
                <AddProperty />
              </SellerRoute>
            }
          />

          <Route
            path="/booking"
            element={
              <BuyerRoute>
                <Booking />
              </BuyerRoute>
            }
          />

          <Route
            path="/wishlist"
            element={
              <BuyerRoute>
                <Wishlist />
              </BuyerRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* 404 Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
