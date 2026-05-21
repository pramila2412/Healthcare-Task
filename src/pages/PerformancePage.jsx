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
  AlertTriangle, CalendarCheck, Activity, Award, Zap,
  ArrowUpRight, ArrowDownRight, Lightbulb, Target,
  UserCheck, Stethoscope,
} from 'lucide-react';
import {
  doctorProfile, performanceSummary, dailyPerformance, weeklyTrends, monthlyReports,
  consultationCompletion, departmentComparison, recentActivity,
  performanceInsights, patientFeedback, patientFeedbackAnalytics,
  performanceSuggestions,
} from '../data/performanceData';
import './PerformancePage.scss';

export function PerformancePage() {
  const [dateRange, setDateRange] = useState('this-month');
  const [filterType, setFilterType] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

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
      consultation: Stethoscope,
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

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'danger',
      medium: 'warning',
      low: 'info',
    };
    return colors[priority] || 'secondary';
  };

  const filteredActivity = recentActivity.filter((item) => {
    const matchesSearch = searchQuery === '' ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.patient.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const formatLastUpdated = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  const ratingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    return { fullStars, hasHalf };
  };

  const { fullStars, hasHalf } = ratingStars(doctorProfile.overallRating);

  return (
    <div className="performance-page space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* ===== Doctor Header Section ===== */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm rounded-xl animate-fade-in">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center text-xl font-bold text-brand-600 flex-shrink-0">
              {doctorProfile.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            {/* Info */}
            <div className="text-center sm:text-left space-y-1">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800">{doctorProfile.name}</h1>
                <Badge variant={doctorProfile.performanceStatus === 'Excellent' ? 'success' : 'warning'}>
                  <Activity className="w-3 h-3 mr-1" />
                  {doctorProfile.performanceStatus}
                </Badge>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {doctorProfile.department}
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {doctorProfile.experience}
                </span>
                <span className="text-gray-300">•</span>
                <span>ID: {doctorProfile.employeeId}</span>
              </div>
            </div>
          </div>
          
          {/* Rating + Last Updated */}
          <div className="flex flex-col items-center lg:items-end gap-1.5 w-full lg:w-auto border-t lg:border-t-0 pt-4 lg:pt-0">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-gray-800">{doctorProfile.overallRating}</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < fullStars
                        ? 'text-amber-400 fill-amber-400'
                        : i === fullStars && hasHalf
                          ? 'text-amber-400 fill-amber-200'
                          : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-xs text-gray-400">
              Last updated: {formatLastUpdated(doctorProfile.lastUpdated)}
            </span>
          </div>
        </div>
      </Card>

      {/* ===== CTA Buttons ===== */}
      <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.05s' }}>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md">
          <Download className="w-4 h-4" />
          Generate Performance Report
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <FileText className="w-4 h-4" />
          Export Analytics
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <Download className="w-4 h-4" />
          Download Report
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <RefreshCw className="w-4 h-4" />
          Refresh Data
        </button>
      </div>

      {/* ===== Search & Filters ===== */}
      <div className="flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-600">Filters:</span>
        </div>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="today">Today</option>
          <option value="this-week">This Week</option>
          <option value="this-month">This Month</option>
          <option value="this-quarter">This Quarter</option>
          <option value="custom">Custom Range</option>
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="all">All Types</option>
          <option value="video">Video</option>
          <option value="in-person">In-Person</option>
          <option value="audio">Audio</option>
        </select>
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="all">All Departments</option>
          <option value="cardiology">Cardiology</option>
          <option value="neurology">Neurology</option>
          <option value="orthopedics">Orthopedics</option>
          <option value="pediatrics">Pediatrics</option>
          <option value="dermatology">Dermatology</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="latest">Sort: Latest</option>
          <option value="rating">Sort: Rating</option>
          <option value="consultations">Sort: Consultations</option>
          <option value="efficiency">Sort: Efficiency</option>
        </select>
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search consultation records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* ===== Performance Summary Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {summaryCards.map((card, index) => (
          <Card key={card.title} className="p-5 hover:shadow-md transition-all duration-300 animate-slide-up group" style={{ animationDelay: `${index * 0.05 + 0.15}s` }}>
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${card.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold flex items-center gap-0.5 ${card.positive ? 'text-emerald-500' : 'text-red-500'}`}>
                {card.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">{card.title}</p>
          </Card>
        ))}
      </div>

      {/* ===== Charts Row 1: Daily + Weekly ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Daily Consultation Performance" subtitle="Completed vs Cancelled per day">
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

        <ChartWrapper title="Weekly Appointment Trends" subtitle="Appointments, follow-ups & new patients">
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

      {/* ===== Charts Row 2: Monthly + Completion ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Monthly Consultation Reports" subtitle="Total consultations over 6 months">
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

        <ChartWrapper title="Consultation Completion Rate" subtitle="Completed vs cancelled breakdown">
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
                {consultationCompletion.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ===== Patient Feedback Analytics Chart ===== */}
      <ChartWrapper title="Patient Feedback Analytics" subtitle="Monthly feedback sentiment breakdown (%)">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={patientFeedbackAnalytics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="positive" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} strokeWidth={2} name="Positive %" />
            <Area type="monotone" dataKey="neutral" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} strokeWidth={2} name="Neutral %" />
            <Area type="monotone" dataKey="negative" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} strokeWidth={2} name="Negative %" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartWrapper>

      {/* ===== Activity + Insights Row ===== */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Doctor Activity Feed */}
        <Card className="xl:col-span-2 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-800">Recent Activity</h3>
              <p className="text-xs text-gray-400 mt-0.5">Latest consultations, treatments & follow-ups</p>
            </div>
            <Badge variant="secondary">{filteredActivity.length} items</Badge>
          </div>
          <div className="p-4 space-y-2 max-h-[420px] overflow-y-auto">
            {filteredActivity.map((item) => {
              const Icon = getActivityIcon(item.type);
              const colorClass = getActivityColor(item.status);
              return (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-default">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${colorClass} group-hover:scale-105 transition-transform`}>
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
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Key Insights
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {performanceInsights.map((insight) => (
              <div key={insight.label} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-gray-200 transition-colors">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{insight.label}</p>
                  <p className="text-lg font-bold text-gray-800 mt-0.5">{insight.value}</p>
                </div>
                <span className="text-sm font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {insight.change}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ===== Department Comparison ===== */}
      <Card>
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-500" />
            Department Performance Comparison
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">How each department scores on overall performance</p>
        </div>
        <div className="p-5">
          <div className="space-y-4">
            {departmentComparison.map((dept) => (
              <div key={dept.department} className="flex items-center gap-4 group">
                <span className="text-sm font-semibold text-gray-700 w-28 flex-shrink-0">{dept.department}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-brand-500 transition-all duration-700 group-hover:opacity-90"
                    style={{ width: `${dept.score}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-gray-800 w-12 text-right">{dept.score}%</span>
                <span className="text-xs text-gray-400 w-20 text-right">{dept.consultations} consults</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* ===== Patient Feedback Distribution ===== */}
      <Card>
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            Patient Feedback Distribution
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Rating breakdown from patient reviews</p>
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
                  <span className="text-xs font-medium text-gray-500 w-20">{fb.label}</span>
                  <span className="text-sm font-semibold text-gray-600 w-12 text-right">{fb.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* ===== Performance Improvement Suggestions ===== */}
      <Card>
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-brand-500" />
            Performance Improvement Suggestions
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">AI-powered recommendations to boost your metrics</p>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {performanceSuggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="p-4 rounded-lg border border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                    <Target className="w-3.5 h-3.5 text-brand-500 group-hover:rotate-12 transition-transform" />
                    {suggestion.title}
                  </h4>
                  <Badge size="sm" variant={getPriorityColor(suggestion.priority)}>
                    {suggestion.priority}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-2">{suggestion.description}</p>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md w-fit">
                  <TrendingUp className="w-3 h-3" />
                  {suggestion.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
