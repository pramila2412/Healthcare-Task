import { Card } from "../ui/Card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../utils/cn";

export function AnalyticsCard({ title, value, trend, isPositive, icon: Icon, colorClass }) {
  return (
    <Card className="group relative overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm hover:border-brand-500 transition-colors">
      <div className="p-5 flex flex-col gap-4 relative z-10">
        <div className="flex justify-between items-start">
          <div className={cn(
            "p-3 rounded-md text-white",
            colorClass
          )}>
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <div className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider",
              isPositive 
                ? "bg-emerald-500/10 text-emerald-600" 
                : "bg-red-500/10 text-red-600"
            )}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {trend}
            </div>
          )}
        </div>
        
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-gray-500 transition-colors">
            {title}
          </p>
          <h3 className="text-2xl font-black text-gray-800 group-hover:translate-x-1 transition-transform">
            {value}
          </h3>
        </div>
      </div>
    </Card>
  );
}
