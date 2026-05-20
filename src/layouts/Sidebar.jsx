import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/auth/authSlice";
import { clearUserProfile } from "../store/user/userSlice";
import {
  LayoutDashboard, Users, Calendar, Activity, FileText, LogOut,
  ChevronLeft, ChevronRight, X, Pill, ClipboardList, TrendingUp,
  DollarSign,
} from "lucide-react";
import { cn } from "../utils/cn";

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const navItems = [
    { section: "Main Menu", items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/" },
      { icon: Calendar, label: "Appointments", path: "/appointments" },
      { icon: Users, label: "Patients", path: "/patients" },
      { icon: Pill, label: "Prescriptions", path: "/prescriptions" },
      { icon: ClipboardList, label: "Lab Reports", path: "/lab-reports" },
    ]},
    { section: "Analytics", items: [
      { icon: Activity, label: "Analytics", path: "/analytics" },
      { icon: TrendingUp, label: "Performance", path: "/performance" },
      { icon: DollarSign, label: "Earnings", path: "/earnings" },
      { icon: FileText, label: "Reports", path: "/reports" },
    ]},
  ];

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearUserProfile());
    navigate("/login", { replace: true });
  };

  const sidebarContent = (
    <>
      {/* Logo area */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-brand-500">
              AIHealthcare
            </span>
          </div>
        )}
        {collapsed && (
          <div className="w-full flex justify-center">
            <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
          </div>
        )}

        {/* Desktop collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex absolute -right-3.5 top-5 bg-white border border-gray-200 rounded-full p-1.5 text-gray-400 hover:text-brand-500 z-10 shadow-sm cursor-pointer transition-colors"
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        {/* Mobile close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation items */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {navItems.map((group) => (
          <div key={group.section}>
            <p className={cn("text-[10px] font-bold text-gray-400 mb-3 px-2 uppercase tracking-widest", collapsed && "hidden")}>
              {group.section}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                      isActive
                        ? "bg-orange-50 text-brand-500 font-bold"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-500 rounded-r-full" />
                    )}
                    <item.icon className={cn("w-5 h-5 flex-shrink-0", isActive && "text-brand-500")} />
                    {!collapsed && <span className="text-sm">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom section */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm">Log Out</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "relative flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300 z-50",
          // Desktop
          "hidden lg:flex",
          collapsed ? "w-20" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 flex flex-col w-72 bg-white border-r border-gray-200 z-50 transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
