import { Bell, Search, Menu, LogOut, X, User, ChevronDown, Edit2, Camera } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { logout } from "../store/auth/authSlice";
import { clearUserProfile, updateUserProfile } from "../store/user/userSlice";
import { Modal } from "../components/ui/Modal";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import dummyData from "../data/dummy.json";

const searchableItems = [
  { label: "Dashboard", path: "/", category: "Pages" },
  { label: "Appointments", path: "/appointments", category: "Pages" },
  { label: "Patients", path: "/patients", category: "Pages" },
  { label: "Prescriptions", path: "/prescriptions", category: "Pages" },
  { label: "Lab Reports", path: "/lab-reports", category: "Pages" },
  { label: "Analytics", path: "/analytics", category: "Pages" },
  { label: "Reports", path: "/reports", category: "Pages" },
  { label: "Performance", path: "/performance", category: "Pages" },
  { label: "Earnings", path: "/earnings", category: "Pages" },
  ...dummyData.recentPatients.map((p) => ({
    label: p.name,
    path: "/patients",
    category: "Patients",
    detail: p.condition,
  })),
  ...dummyData.upcomingAppointments.map((a) => ({
    label: a.patientName,
    path: "/appointments",
    category: "Appointments",
    detail: `${a.time} — ${a.type}`,
  })),
];

export function Header({ onMenuClick }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const searchInputRef = useRef(null);
  const desktopSearchRef = useRef(null);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get logged-in user from Redux store
  const authUser = useSelector((state) => state.auth.user);
  const userProfile = useSelector((state) => state.user.profile);
  const { notifications } = dummyData;
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Use API profile if available, fallback to auth user
  const displayUser = userProfile || authUser;
  const userName = displayUser?.name || "Doctor";
  const userEmail = displayUser?.email || "";
  const userCompany = displayUser?.org || displayUser?.company?.name || "Healthcare Professional";
  const userPhone = displayUser?.phone || "";
  const userLocation = displayUser?.location || (displayUser?.address ? `${displayUser.address.city}, ${displayUser.address.suite}` : "");
  const userAvatar = displayUser?.avatar || "https://cdn-icons-png.flaticon.com/512/3774/3774299.png";

  const formik = useFormik({
    initialValues: {
      name: userName,
      phone: userPhone,
      location: userLocation,
      org: userCompany,
      avatar: userAvatar,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Full Name is required"),
      phone: Yup.string().required("Mobile Number is required"),
      location: Yup.string().required("Location is required"),
      org: Yup.string().required("Organization is required"),
    }),
    enableReinitialize: true,
    onSubmit: (values) => {
      dispatch(updateUserProfile(values));
      setEditProfileOpen(false);
      setProfileOpen(false);
    },
  });

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredResults = searchQuery.trim()
    ? searchableItems.filter(
        (item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.detail && item.detail.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  // Focus search input when modal opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current.focus(), 100);
    }
  }, [searchOpen]);

  const handleSearchSelect = (item) => {
    navigate(item.path);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleDesktopSearch = (e) => {
    if (e.key === "Enter") {
      setSearchOpen(true);
      setSearchQuery(e.target.value);
      e.target.value = "";
    }
  };

  const handleDesktopFocus = () => {
    setSearchOpen(true);
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearUserProfile());
    navigate("/login", { replace: true });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        formik.setFieldValue("avatar", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };



  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Left: Hamburger + Search */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="relative w-full max-w-md hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              ref={desktopSearchRef}
              type="text"
              placeholder="Search patients, appointments, reports..."
              onFocus={handleDesktopFocus}
              onKeyDown={handleDesktopSearch}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 text-gray-800 placeholder:text-gray-400 border border-gray-200 focus:bg-white focus:border-brand-500 outline-none text-sm transition-all"
            />
          </div>

          {/* Mobile search icon */}
          <button
            onClick={() => setSearchOpen(true)}
            className="sm:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Right: Actions + User Profile */}
        <div className="flex items-center gap-2 md:gap-3">

          <button
            onClick={() => setNotifOpen(true)}
            className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="h-8 w-px bg-gray-200 mx-1 hidden md:block" />

          {/* User Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {userAvatar ? (
                <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-lg object-cover bg-gray-100" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white text-xs font-bold">
                  {userName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-gray-800 leading-tight">{userName}</p>
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-tighter">{userCompany}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden md:block" />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl border border-gray-200 shadow-xl z-50 overflow-hidden animate-scale-in">
                <div className="p-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white">
                  <div className="flex items-center gap-3">
                    {userAvatar ? (
                      <img src={userAvatar} alt={userName} className="w-12 h-12 rounded-xl object-cover border-2 border-white/20" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-lg font-bold">
                        {userName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-sm">{userName}</p>
                      <p className="text-xs opacity-80">{userEmail}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  {userPhone && (
                    <div className="px-3 py-2 text-xs text-gray-500">
                      <span className="font-semibold text-gray-600">Phone:</span> {userPhone}
                    </div>
                  )}
                  {userLocation && (
                    <div className="px-3 py-2 text-xs text-gray-500">
                      <span className="font-semibold text-gray-600">Location:</span> {userLocation}
                    </div>
                  )}
                  {userCompany && (
                    <div className="px-3 py-2 text-xs text-gray-500">
                      <span className="font-semibold text-gray-600">Org:</span> {userCompany}
                    </div>
                  )}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={() => {
                        setEditProfileOpen(true);
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4 text-gray-500" />
                      Edit Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <Modal 
        isOpen={searchOpen} 
        onClose={() => { setSearchOpen(false); setSearchQuery(""); }} 
        title="Search" 
        size="md"
        disableRestoreFocus
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search patients, appointments, pages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredResults.length > 0) {
                  handleSearchSelect(filteredResults[0]);
                }
              }}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none text-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto space-y-1 custom-scrollbar">
            {searchQuery.trim() === "" ? (
              <p className="text-sm text-gray-500 text-center py-6">Start typing to search...</p>
            ) : filteredResults.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">No results found for &quot;{searchQuery}&quot;</p>
            ) : (
              filteredResults.map((item, idx) => (
                <button
                  key={`${item.label}-${idx}`}
                  onClick={() => handleSearchSelect(item)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500 text-xs font-bold">
                      {item.label[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 group-hover:text-brand-500 transition-colors">{item.label}</p>
                      {item.detail && <p className="text-xs text-gray-400">{item.detail}</p>}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide bg-gray-100 px-2 py-1 rounded-md">{item.category}</span>
                </button>
              ))
            )}
          </div>
        </div>
      </Modal>

      {/* Notification Modal */}
      <Modal isOpen={notifOpen} onClose={() => setNotifOpen(false)} title="Notifications" size="md">
        <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-3 rounded-xl border transition-all hover:translate-x-1 ${
                notif.read
                  ? "border-gray-100 bg-transparent"
                  : "border-brand-500/20 bg-brand-500/5 shadow-sm shadow-brand-500/5"
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-sm font-semibold text-gray-800">{notif.title}</h4>
                <span className="text-[10px] text-gray-400 font-medium">{notif.time}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{notif.message}</p>
            </div>
          ))}
        </div>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal isOpen={editProfileOpen} onClose={() => setEditProfileOpen(false)} title="Edit Profile" size="md">
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="flex flex-col items-center justify-center mb-6">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              {formik.values.avatar ? (
                <img src={formik.values.avatar} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 shadow-sm" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-brand-100 border-4 border-gray-100 shadow-sm flex items-center justify-center text-brand-600 text-3xl font-bold">
                  {formik.values.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || <User size={40} />}
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">Click to change photo</p>
          </div>

          <div className="space-y-3">
            <Input
              label="Full Name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && formik.errors.name}
            />
            
            <Input
              label="Mobile Number"
              name="phone"
              type="tel"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && formik.errors.phone}
            />

            <Input
              label="Location"
              name="location"
              value={formik.values.location}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.location && formik.errors.location}
              placeholder="City, State"
            />

            <Input
              label="Organization"
              name="org"
              value={formik.values.org}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.org && formik.errors.org}
            />
          </div>

          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              variant="secondary"
              type="button"
              onClick={() => setEditProfileOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              disabled={!formik.isValid || !formik.dirty}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
