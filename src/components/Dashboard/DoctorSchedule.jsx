import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Clock, Video, User } from "lucide-react";
import dummyData from "../../data/dummy.json";

export function DoctorSchedule() {
  const { upcomingAppointments } = dummyData;



  return (
    <Card className="flex flex-col h-full bg-white border border-gray-200 shadow-sm">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-gray-800">Doctor Schedule</h3>
        <button className="text-xs font-bold text-brand-500 hover:underline cursor-pointer">View All</button>
      </div>
      <div className="p-2 flex-1 overflow-y-auto custom-scrollbar">
        <div className="space-y-1">
          {upcomingAppointments.map((apt) => (
            <div key={apt.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-all group cursor-pointer border border-transparent hover:border-gray-200">
              <div className="flex flex-col items-center min-w-[70px] pt-1">
                <span className="text-sm font-black text-gray-700 group-hover:text-brand-500 transition-colors">{apt.time.split(' ')[0]}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{apt.time.split(' ')[1]}</span>
              </div>
              
              <div className="w-px h-12 bg-gray-100 mt-1 relative">
                <div className="absolute top-0 -left-[3px] w-1.5 h-1.5 rounded-full bg-brand-500 group-hover:scale-125 transition-transform"></div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-bold text-gray-800 group-hover:text-brand-500 transition-colors text-sm truncate">{apt.patientName}</h4>
                </div>
                <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                  <span className="flex items-center gap-1">
                    {apt.type.includes('Video') ? <Video className="w-3 h-3 text-brand-500" /> : <User className="w-3 h-3 text-blue-500" />}
                    {apt.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-300" />
                    30 min
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
