import { Bell, Search, Menu, LogOut, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "../components/ui/Modal";
import dummyData from "../data/dummy.json";

const searchableItems = [
  { label: "Dashboard", path: "/", category: "Pages" },
  { label: "Appointments", path: "/appointments", category: "Pages" },
  { label: "Patients", path: "/patients", category: "Pages" },
  { label: "Prescriptions", path: "/prescriptions", category: "Pages" },
  { label: "Lab Reports", path: "/lab-reports", category: "Pages" },
  { label: "Analytics", path: "/analytics", category: "Pages" },
  { label: "Reports", path: "/reports", category: "Pages" },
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
  const searchInputRef = useRef(null);
  const desktopSearchRef = useRef(null);
  const navigate = useNavigate();
  const { doctor, notifications } = dummyData;
  const unreadCount = notifications.filter((n) => !n.read).length;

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

        {/* Right: Actions */}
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

          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-gray-800">{doctor.name}</p>
              <p className="text-[10px] font-medium text-gray-500 uppercase tracking-tighter">{doctor.specialization}</p>
            </div>
          </div>

          <button
            className="p-2 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer ml-1"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Search Modal */}
      <Modal isOpen={searchOpen} onClose={() => { setSearchOpen(false); setSearchQuery(""); }} title="Search" size="md">
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search patients, appointments, pages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
              <p className="text-sm text-gray-500 text-center py-6">No results found for "{searchQuery}"</p>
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
    </>
  );
}
