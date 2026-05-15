import { useNavigate } from "react-router-dom";
import { AnalyticsCard } from "../components/Dashboard/AnalyticsCard";
import { DoctorSchedule } from "../components/Dashboard/DoctorSchedule";
// Removed AIInsights import
import {
  WeeklyAppointmentsChart,
  AgeDistributionChart,
  ConsultationModeChart,
  PatientGrowthChart,
} from "../components/Dashboard/Charts";
import { Breadcrumb } from "../components/ui/Breadcrumb";
import { CardSkeleton, ChartSkeleton } from "../components/ui/Skeleton";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { useLoading } from "../hooks/useLoading";
import { 
  Users, Calendar, Activity, AlertTriangle, Pill, 
  Video, Play, FileText, Clipboard, Search 
} from "lucide-react";
import dummyData from "../data/dummy.json";

export function DashboardPage() {
  const { doctor, analytics, upcomingAppointments, criticalAlerts, recentPatients } = dummyData;
  const isLoading = useLoading(800);
  const navigate = useNavigate();

  const quickActions = [
    { icon: Play, label: "Start Consultation", color: "bg-emerald-500", path: "/appointments" },
    { icon: Search, label: "View Patient Records", color: "bg-blue-500", path: "/patients" },
    { icon: Pill, label: "Write Prescription", color: "bg-purple-500", path: "/prescriptions" },
    { icon: FileText, label: "Upload Reports", color: "bg-amber-500", path: "/lab-reports" },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* 3. Welcome Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Good Morning, {doctor.name} 👋
          </h1>
          <p className="text-gray-500 mt-1.5 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-500" />
            You have <span className="font-bold text-brand-500">{doctor.todayAppointmentsCount} appointments</span> today.
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => navigate("/appointments")}
            className="flex-1 md:flex-none bg-white text-gray-700 px-5 py-3 rounded-lg text-sm font-semibold border border-gray-200 hover:bg-gray-50 transition-all cursor-pointer shadow-sm"
          >
            View Schedule
          </button>
          <button
            onClick={() => navigate("/appointments")}
            className="flex-1 md:flex-none bg-brand-500 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-all cursor-pointer shadow-sm"
          >
            + New Appointment
          </button>
        </div>
      </div>

      {/* 4. Analytics / Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {isLoading ? (
          [...Array(6)].map((_, i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <AnalyticsCard
              title="Today's Appointments"
              value={analytics.todayAppointments}
              trend={analytics.appointmentsTrend}
              isPositive={true}
              icon={Calendar}
              colorClass="bg-brand-500"
            />
            <AnalyticsCard
              title="Total Patients"
              value={analytics.totalPatients}
              trend={analytics.patientsTrend}
              isPositive={true}
              icon={Users}
              colorClass="bg-blue-500"
            />
            <AnalyticsCard
              title="Pending Reports"
              value={analytics.pendingReports}
              trend={analytics.reportsTrend}
              isPositive={false}
              icon={Clipboard}
              colorClass="bg-amber-500"
            />
            <AnalyticsCard
              title="Critical Alerts"
              value={analytics.criticalAlerts}
              trend={analytics.alertsTrend}
              isPositive={false}
              icon={AlertTriangle}
              colorClass="bg-red-500"
            />
            <AnalyticsCard
              title="Online Consultations"
              value={analytics.onlineConsultations}
              trend={analytics.consultationsTrend}
              isPositive={true}
              icon={Video}
              colorClass="bg-purple-500"
            />
            <AnalyticsCard
              title="Prescription Requests"
              value={analytics.prescriptionRequests}
              trend={analytics.prescriptionsTrend}
              isPositive={true}
              icon={Pill}
              colorClass="bg-indigo-500"
            />
          </>
        )}
      </div>

      {/* 11. Telemedicine Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => navigate(action.path)}
            className="flex items-center gap-3 p-4 rounded-lg bg-white border border-gray-200 hover:border-brand-500 transition-all cursor-pointer group shadow-sm"
          >
            <div className={`p-3 rounded-md ${action.color} text-white transition-transform`}>
              <action.icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-gray-700 text-left leading-tight group-hover:text-brand-500">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {/* 5. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : (
          <>
            <WeeklyAppointmentsChart />
            <PatientGrowthChart />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {isLoading ? (
            <>
              <ChartSkeleton />
              <ChartSkeleton />
            </>
          ) : (
            <>
              <AgeDistributionChart />
              <ConsultationModeChart />
            </>
          )}
        </div>
      </div>

      {/* 6. Appointments + 7. Recent Patients */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* 6. Today's Appointment List */}
        <Card className="xl:col-span-2 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Today&apos;s Appointments</h3>
            <button
              onClick={() => navigate("/appointments")}
              className="text-xs font-bold text-brand-500 hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Patient Name</th>
                  <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {upcomingAppointments.map((apt) => (
                  <tr
                    key={apt.id}
                    onClick={() => navigate("/appointments")}
                    className="hover:bg-gray-50 transition-colors cursor-pointer group"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-gray-500 text-xs">
                          {apt.patientName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-bold text-gray-700 group-hover:text-brand-500 transition-colors">
                          {apt.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">{apt.time}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
                        {apt.type === 'Video' ? <Video className="w-3.5 h-3.5 text-brand-500" /> : <Users className="w-3.5 h-3.5 text-blue-500" />}
                        {apt.type}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* 10. Doctor Schedule Widget */}
        <DoctorSchedule />
      </div>

      {/* 7. Recent Patients + 8. Critical Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 7. Recent Patients */}
        <Card>
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Recent Patients</h3>
          </div>
          <div className="p-4 space-y-3">
            {recentPatients.map((patient) => (
              <div
                key={patient.id}
                onClick={() => navigate("/patients")}
                className="flex items-center justify-between p-3 rounded-lg bg-white border border-gray-200 cursor-pointer hover:border-brand-500 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-brand-500/10 flex items-center justify-center text-brand-500 font-bold">
                    {patient.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{patient.name}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[150px]">{patient.condition}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">{patient.lastConsultation}</p>
                  <Badge size="sm" variant={patient.status === 'Critical' ? 'danger' : 'primary'}>{patient.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 8. Critical Alerts Widget */}
        <Card className="border-red-200">
          <div className="p-5 border-b border-gray-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <h3 className="font-bold text-gray-800">Critical Alerts</h3>
          </div>
          <div className="p-4 space-y-3">
            {criticalAlerts.map((alert) => (
              <div key={alert.id} className="flex gap-4 p-4 rounded-lg bg-white border border-red-200">
                <div className="flex-shrink-0 w-10 h-10 rounded-md bg-red-50 flex items-center justify-center text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-bold text-red-700 truncate">{alert.patient}</p>
                    <span className="text-[10px] font-bold text-red-400 uppercase">{alert.time}</span>
                  </div>
                  <p className="text-xs text-red-600 font-medium">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
