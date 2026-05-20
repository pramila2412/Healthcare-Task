import { useState } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ChartWrapper } from '../components/ui/ChartWrapper';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  TrendingUp, Users, XCircle, Star, Clock, RefreshCw,
  Download, FileText, BarChart3, Filter, Search, CheckCircle2,
  AlertTriangle, CalendarCheck,
} from 'lucide-react';
import {
  performanceSummary, dailyPerformance, weeklyTrends, monthlyReports,
  consultationCompletion, departmentComparison, recentActivity,
  performanceInsights, patientFeedback,
} from '../data/performanceData';
import './PerformancePage.scss';

const CHART_COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f97316', '#8b5cf6'];

export function PerformancePage() {
  const [dateRange, setDateRange] = useState('this-month');
  const [filterType, setFilterType] = useState('all');

  const summaryCards = [
    { title: 'Total Consultations', value: performanceSummary.totalConsultations.toLocaleString(), icon: Users, color: 'bg-blue-500', trend: '+12.5%', positive: true },
    { title: 'Completed', value: performanceSummary.completedAppointments.toLocaleString(), icon: CheckCircle2, color: 'bg-emerald-500', trend: '+8.2%', positive: true },
    { title: 'Cancelled', value: performanceSummary.cancelledAppointments, icon: XCircle, color: 'bg-red-500', trend: '-3.1%', positive: true },
    { title: 'Satisfaction Score', value: `${performanceSummary.satisfactionScore}/5`, icon: Star, color: 'bg-amber-500', trend: '+0.3', positive: true },
    { title: 'Avg Duration', value: performanceSummary.avgConsultationDuration, icon: Clock, color: 'bg-purple-500', trend: '-2 min', positive: true },
    { title: 'Follow-Up Rate', value: performanceSummary.followUpSuccessRate, icon: RefreshCw, color: 'bg-brand-500', trend: '+1.8%', positive: true },
  ];

  const getActivityIcon = (type) => {
    const icons = {
      consultation: CheckCircle2,
      treatment: FileText,
      missed: AlertTriangle,
      followup: CalendarCheck,
      notes: FileText,
    };
    return icons[type] || FileText;
  };

  const getActivityColor = (status) => {
    const colors = {
      completed: 'text-emerald-500 bg-emerald-50',
      missed: 'text-red-500 bg-red-50',
      scheduled: 'text-blue-500 bg-blue-50',
    };
    return colors[status] || 'text-gray-500 bg-gray-50';
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Performance Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your consultation metrics and performance insights
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors cursor-pointer">
            <Download className="w-4 h-4" />
            Generate Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
            <FileText className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-600">Filters:</span>
        </div>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500"
        >
          <option value="today">Today</option>
          <option value="this-week">This Week</option>
          <option value="this-month">This Month</option>
          <option value="this-quarter">This Quarter</option>
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Types</option>
          <option value="video">Video</option>
          <option value="in-person">In-Person</option>
          <option value="audio">Audio</option>
        </select>
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search consultations..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-brand-500"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {summaryCards.map((card) => (
          <Card key={card.title} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${card.color} text-white`}>
                <card.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold ${card.positive ? 'text-emerald-500' : 'text-red-500'}`}>
                {card.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">{card.title}</p>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Daily Consultation Performance" icon={BarChart3}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dailyPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="completed" fill="#22c55e" name="Completed" radius={[4, 4, 0, 0]} />
              <Bar dataKey="cancelled" fill="#ef4444" name="Cancelled" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Weekly Appointment Trends" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="appointments" stroke="#3b82f6" strokeWidth={2.5} name="Appointments" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="followUps" stroke="#f97316" strokeWidth={2.5} name="Follow-Ups" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="newPatients" stroke="#8b5cf6" strokeWidth={2.5} name="New Patients" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Monthly Consultation Reports" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyReports}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
              />
              <Area type="monotone" dataKey="consultations" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} strokeWidth={2.5} name="Consultations" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Consultation Completion Rate">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={consultationCompletion}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {consultationCompletion.map((entry, index) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* Activity + Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <Card className="xl:col-span-2 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Recent Activity</h3>
          </div>
          <div className="p-4 space-y-3">
            {recentActivity.map((item) => {
              const Icon = getActivityIcon(item.type);
              const colorClass = getActivityColor(item.status);
              return (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700">{item.description}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                  <Badge size="sm" variant={item.status === 'completed' ? 'primary' : item.status === 'missed' ? 'danger' : 'info'}>
                    {item.status}
                  </Badge>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Performance Insights */}
        <Card>
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Key Insights</h3>
          </div>
          <div className="p-4 space-y-3">
            {performanceInsights.map((insight) => (
              <div key={insight.label} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{insight.label}</p>
                  <p className="text-lg font-bold text-gray-800 mt-0.5">{insight.value}</p>
                </div>
                <span className="text-sm font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md">
                  {insight.change}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Department Comparison */}
      <Card>
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Department Performance Comparison</h3>
        </div>
        <div className="p-5">
          <div className="space-y-4">
            {departmentComparison.map((dept) => (
              <div key={dept.department} className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gray-700 w-28 flex-shrink-0">{dept.department}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"
                    style={{ width: `${dept.score}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-gray-800 w-12 text-right">{dept.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Patient Feedback */}
      <Card>
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Patient Feedback Distribution</h3>
        </div>
        <div className="p-5">
          <div className="space-y-3">
            {patientFeedback.map((fb) => {
              const maxCount = Math.max(...patientFeedback.map(f => f.count));
              return (
                <div key={fb.rating} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-28 flex-shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < fb.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-400 transition-all duration-500"
                      style={{ width: `${(fb.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-600 w-16 text-right">{fb.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
