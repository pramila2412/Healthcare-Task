import { Card } from "./Card";
import { cn } from "../../utils/cn";

export function ChartWrapper({ title, subtitle, action, children, className }) {
  return (
    <Card className={cn("flex flex-col h-full", className)}>
      <div className="p-5 pb-0 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="flex-1 p-5 min-h-[250px]">
        {children}
      </div>
    </Card>
  );
}
