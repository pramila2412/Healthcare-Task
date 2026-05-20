import { cn } from "../../utils/cn";

export function Badge({ className, variant = "default", size, children, ...props }) {
  const baseStyle = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2";
  
  const variants = {
    default: "border-transparent bg-gray-800 text-white hover:bg-gray-700",
    primary: "border-transparent bg-orange-100 text-orange-700",
    success: "border-transparent bg-emerald-100 text-emerald-700",
    warning: "border-transparent bg-amber-100 text-amber-700",
    danger: "border-transparent bg-red-100 text-red-700",
    info: "border-transparent bg-blue-100 text-blue-700",
    secondary: "border-transparent bg-gray-100 text-gray-700",
    outline: "text-gray-800",
  };

  return (
    <div className={cn(baseStyle, variants[variant], className)} {...props}>
      {children}
    </div>
  );
}
