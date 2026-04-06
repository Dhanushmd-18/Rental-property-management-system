import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Calendar,
  MapPin,
  Tag,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  Camera,
  Pencil,
  Save,
  X,
  Phone,
  BadgeInfo,
} from "lucide-react";
import api from "../api/axios.js";

const PROFILE_STORE_KEY = "rentease_profile_overrides";

const readProfileOverrides = () => {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_STORE_KEY) || "{}");
  } catch {
    return {};
  }
};

const getProfileKey = (user) => String(user?.id || user?.email || "");

const mergeProfileData = (user) => {
  const overrides = readProfileOverrides();
  const key = getProfileKey(user);
  return {
    ...user,
    ...(overrides[key] || {}),
  };
};

const Profile = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(() =>
    mergeProfileData(JSON.parse(localStorage.getItem("user") || "null")),
  );
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    profileImage: "",
  });

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    setProfileForm({
      name: currentUser.name || currentUser.fullName || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      location: currentUser.location || "",
      bio: currentUser.bio || "",
      profileImage: currentUser.profileImage || "",
    });
  }, [currentUser]);

  useEffect(() => {
    const fetchUserBookings = async () => {
      if (!currentUser?.id) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get(`/bookings/user/${currentUser.id}`);
        setBookings(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchUserBookings();
  }, [currentUser?.id]);

  const handleProfileImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileForm((prev) => ({
        ...prev,
        profileImage: String(reader.result || ""),
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    if (!profileForm.name.trim()) {
      alert("Name is required");
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: profileForm.name.trim(),
      fullName: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
      location: profileForm.location.trim(),
      bio: profileForm.bio.trim(),
      profileImage: profileForm.profileImage,
    };

    const profileOverrides = readProfileOverrides();
    const profileKey = getProfileKey(updatedUser);
    profileOverrides[profileKey] = {
      name: updatedUser.name,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      phone: updatedUser.phone,
      location: updatedUser.location,
      bio: updatedUser.bio,
      profileImage: updatedUser.profileImage,
    };

    localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(profileOverrides));

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setIsEditing(false);
    alert("Profile updated successfully");
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?"))
      return;

    try {
      await api.delete(`/bookings/${bookingId}`);
      setBookings(bookings.filter((b) => b.id !== bookingId));
      alert("Booking cancelled successfully.");
    } catch (err) {
      alert("Could not cancel booking. It might be too close to the date.");
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "APPROVED":
        return <CheckCircle size={16} className="text-green-500" />;
      case "PENDING":
        return <Clock size={16} className="text-yellow-500" />;
      default:
        return <XCircle size={16} className="text-red-500" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: User Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm sticky top-28">
            <div className="flex flex-col items-center text-center">
              <label className="relative mb-4 block cursor-pointer">
                {profileForm.profileImage ? (
                  <img
                    src={profileForm.profileImage}
                    alt="Profile"
                    className="h-24 w-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-24 w-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                    {(profileForm.name || profileForm.email || "U")
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                )}
                {isEditing && (
                  <div className="absolute -bottom-1 -right-1 rounded-full bg-slate-900 p-2 text-white shadow">
                    <Camera size={14} />
                  </div>
                )}
                {isEditing && (
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageChange}
                  />
                )}
              </label>

              {!isEditing ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {profileForm.name || currentUser?.username || "User"}
                  </h2>
                  <p className="text-gray-500 flex items-center gap-2 mt-1">
                    <Mail size={16} /> {profileForm.email || "No email"}
                  </p>
                  {profileForm.phone ? (
                    <p className="text-gray-500 flex items-center gap-2 mt-1">
                      <Phone size={16} /> {profileForm.phone}
                    </p>
                  ) : null}
                  {profileForm.location ? (
                    <p className="text-gray-500 flex items-center gap-2 mt-1">
                      <MapPin size={16} /> {profileForm.location}
                    </p>
                  ) : null}
                </>
              ) : (
                <div className="w-full space-y-3 text-left">
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="Full name"
                  />
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="Email"
                  />
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="Phone"
                  />
                  <input
                    type="text"
                    value={profileForm.location}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="Location"
                  />
                  <textarea
                    value={profileForm.bio}
                    onChange={(e) =>
                      setProfileForm((prev) => ({
                        ...prev,
                        bio: e.target.value,
                      }))
                    }
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="Short bio"
                  />
                </div>
              )}

              <div className="mt-5 flex w-full gap-2">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    <Pencil size={16} /> Edit Profile
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleSaveProfile}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      <Save size={16} /> Save
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setProfileForm({
                          name:
                            currentUser?.name || currentUser?.fullName || "",
                          email: currentUser?.email || "",
                          phone: currentUser?.phone || "",
                          location: currentUser?.location || "",
                          bio: currentUser?.bio || "",
                          profileImage: currentUser?.profileImage || "",
                        });
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <X size={16} /> Cancel
                    </button>
                  </>
                )}
              </div>

              {profileForm.bio ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-left text-sm text-slate-600">
                  <BadgeInfo size={16} className="mt-0.5 shrink-0" />
                  {profileForm.bio}
                </p>
              ) : null}

              <div className="mt-6 w-full pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">Member since</span>
                  <span className="font-semibold text-gray-900">2024</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Identity</span>
                  <span className="font-semibold text-green-600">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Bookings Management */}
        <div className="lg:col-span-2">
          <h3 className="text-3xl font-black text-gray-900 mb-8">My Trips</h3>

          {loading ? (
            <p>Loading your trips...</p>
          ) : bookings.length > 0 ? (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col md:flex-row gap-6 hover:shadow-md transition shadow-sm"
                >
                  {/* Property Mini Image */}
                  <div className="w-full md:w-40 h-32 bg-gray-200 rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={
                        booking.property?.imageUrl ||
                        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
                      }
                      alt="property"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-xl text-gray-900">
                          {booking.property?.title}
                        </h4>
                        <p className="text-gray-500 flex items-center gap-1 text-sm mt-1">
                          <MapPin size={14} /> {booking.property?.location}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border ${
                          booking.status === "APPROVED"
                            ? "bg-green-50 border-green-200 text-green-700"
                            : booking.status === "REJECTED"
                              ? "bg-red-50 border-red-200 text-red-700"
                              : "bg-yellow-50 border-yellow-200 text-yellow-700"
                        }`}
                      >
                        {getStatusIcon(booking.status)} {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />
                        <span>
                          {booking.startDate} to {booking.endDate}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Tag size={16} />
                        <span className="font-bold text-gray-900">
                          ${booking.totalPrice} total
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition"
                      title="Cancel Booking"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
              <p className="text-gray-500 text-lg">No trips booked yet.</p>
              <button
                onClick={() => navigate("/properties")}
                className="mt-4 text-blue-600 font-bold"
              >
                Start exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
