import { Breadcrumb } from "../components/ui/Breadcrumb";
import {
  WeeklyAppointmentsChart,
  AgeDistributionChart,
  ConsultationModeChart,
  PatientGrowthChart,
} from "../components/Dashboard/Charts";
import { Card } from "../components/ui/Card";
import { TrendingUp, Users, Calendar, Clock, Video } from "lucide-react";
import dummyData from "../data/dummy.json";

export function AnalyticsPage() {
  const { analytics } = dummyData;

  const kpiCards = [
    {
      title: "Patient Growth Rate",
      value: analytics.patientsTrend,
      subtitle: "vs last month",
      icon: TrendingUp,
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
    {
      title: "Today's Appointments",
      value: analytics.todayAppointments,
      subtitle: "scheduled today",
      icon: Calendar,
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      title: "Consultation Load",
      value: analytics.onlineConsultations,
      subtitle: "online sessions",
      icon: Video,
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      title: "Prescription Req",
      value: analytics.prescriptionRequests,
      subtitle: "pending approval",
      icon: Clock,
      bgColor: "bg-brand-500/10",
      textColor: "text-brand-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      <div>
        <h1 className="text-2xl font-bold text-gray-800">Analytics Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          Detailed performance metrics for {dummyData.doctor.name}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card
            key={kpi.title}
            className="p-6 bg-white border border-gray-200"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-md ${kpi.bgColor} ${kpi.textColor}`}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{kpi.title}</p>
                <p className={`text-3xl font-black ${kpi.textColor}`}>{kpi.value}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4 font-medium pl-1">{kpi.subtitle}</p>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyAppointmentsChart />
        <PatientGrowthChart />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AgeDistributionChart />
        <ConsultationModeChart />
      </div>
    </div>
  );
}
