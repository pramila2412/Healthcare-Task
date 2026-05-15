import { Card } from "../ui/Card";
import { AlertCircle, CalendarCheck, FileText, Settings, Clock } from "lucide-react";
import dummyData from "../../data/dummy.json";

export function RecentActivity() {
  const { recentActivity } = dummyData;

  const getIcon = (type) => {
    switch(type) {
      case 'alert': return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'appointment': return <CalendarCheck className="w-4 h-4 text-emerald-500" />;
      case 'report': return <FileText className="w-4 h-4 text-brand-500" />;
      case 'system': return <Settings className="w-4 h-4 text-blue-500" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getBg = (type) => {
    switch(type) {
      case 'alert': return 'bg-red-50';
      case 'appointment': return 'bg-emerald-50';
      case 'report': return 'bg-orange-50';
      case 'system': return 'bg-blue-50';
      default: return 'bg-gray-50';
    }
  };

  return (
    <Card className="flex flex-col h-full bg-white border border-gray-200">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">Recent Activity</h3>
      </div>
      <div className="p-4 flex-1">
        <div className="relative border-l border-gray-200 ml-3 space-y-6">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="relative pl-6">
              <div className={`absolute -left-[13px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center ${getBg(activity.type)} border-[3px] border-white`}>
                {getIcon(activity.type)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">{activity.message}</p>
                <span className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                  <Clock className="w-3 h-3 text-gray-300" />
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
