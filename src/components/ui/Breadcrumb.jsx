import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const routeLabels = {
  "": "Dashboard",
  patients: "Patients",
  appointments: "Appointments",
  analytics: "Analytics",
  reports: "Reports",
  settings: "Settings",
};

export function Breadcrumb() {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center gap-1.5 text-sm mb-5">
      <Link
        to="/"
        className="flex items-center gap-1 text-gray-400 hover:text-brand-500 transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {pathParts.map((part, index) => {
        const path = "/" + pathParts.slice(0, index + 1).join("/");
        const isLast = index === pathParts.length - 1;
        const label = routeLabels[part] || part.charAt(0).toUpperCase() + part.slice(1);

        return (
          <span key={path} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
            {isLast ? (
              <span className="text-gray-700 font-medium">{label}</span>
            ) : (
              <Link to={path} className="text-gray-400 hover:text-brand-500 transition-colors">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
