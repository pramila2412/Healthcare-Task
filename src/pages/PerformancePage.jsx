import { useState } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ChartWrapper } from '../components/ui/ChartWrapper';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Select } from '../components/ui/Select';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  TrendingUp, Users, XCircle, Star, Clock, RefreshCw,
  Download, FileText, BarChart3, Filter, Search, CheckCircle2,
  AlertTriangle, CalendarCheck, Activity, Award, Zap,
  ArrowUpRight, ArrowDownRight, Lightbulb, Target,
  Stethoscope, Printer, SearchX,
} from 'lucide-react';
import {
  doctorProfile, performanceSummary, dailyPerformance, weeklyTrends, monthlyReports,
  consultationCompletion, departmentComparison, recentActivity,
  performanceInsights, patientFeedback, patientFeedbackAnalytics,
  performanceSuggestions,
} from '../data/performanceData';
import './PerformancePage.scss';

export function PerformancePage() {
  // Page core data state
  const [data, setData] = useState({
    doctorProfile,
    performanceSummary,
    dailyPerformance,
    weeklyTrends,
    monthlyReports,
    consultationCompletion,
    departmentComparison,
    recentActivity,
    performanceInsights,
    patientFeedback,
    patientFeedbackAnalytics,
    performanceSuggestions,
  });

  // Dropdown & Search states
  const [dateRange, setDateRange] = useState('this-month');
  const [filterType, setFilterType] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  // UI Interactive states
  const [toasts, setToasts] = useState([]);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simple and elegant Toast notifier
  const addToast = (message, type = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  // Doctors corresponding to department selections
  const departmentDoctors = {
    cardiology: {
      name: 'Anuradha D.',
      department: 'Cardiology',
      performanceStatus: 'Excellent',
      overallRating: 4.8,
      lastUpdated: new Date().toISOString(),
      employeeId: 'DOC-1024',
      experience: '12 Years',
    },
    neurology: {
      name: 'Dr. Amit Patel',
      department: 'Neurology',
      performanceStatus: 'Excellent',
      overallRating: 4.9,
      lastUpdated: new Date().toISOString(),
      employeeId: 'DOC-2051',
      experience: '15 Years',
    },
    orthopedics: {
      name: 'Dr. Vikram Malhotra',
      department: 'Orthopedics',
      performanceStatus: 'Good',
      overallRating: 4.7,
      lastUpdated: new Date().toISOString(),
      employeeId: 'DOC-3104',
      experience: '10 Years',
    },
    pediatrics: {
      name: 'Dr. Sneha Reddy',
      department: 'Pediatrics',
      performanceStatus: 'Good',
      overallRating: 4.6,
      lastUpdated: new Date().toISOString(),
      employeeId: 'DOC-4215',
      experience: '8 Years',
    },
    dermatology: {
      name: 'Dr. Ritu Kapoor',
      department: 'Dermatology',
      performanceStatus: 'Excellent',
      overallRating: 4.8,
      lastUpdated: new Date().toISOString(),
      employeeId: 'DOC-5842',
      experience: '14 Years',
    },
  };

  const activeDoctor = departmentFilter !== 'all' ? (departmentDoctors[departmentFilter] || departmentDoctors.cardiology) : departmentDoctors.cardiology;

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

  const formatLastUpdated = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  // ==========================================
  // DYNAMIC CALCULATIONS & FILTERING SYSTEM
  // ==========================================

  // Dynamic summary cards calculation
  const getSummaryCards = () => {
    let multiplier = 1;
    if (dateRange === 'today') multiplier = 0.02;
    else if (dateRange === 'this-week') multiplier = 0.25;
    else if (dateRange === 'this-quarter') multiplier = 3.0;

    let typeModifier = 1;
    if (filterType === 'video') typeModifier = 0.35;
    else if (filterType === 'in-person') typeModifier = 0.5;
    else if (filterType === 'audio') typeModifier = 0.15;

    let deptModifier = 1;
    if (departmentFilter !== 'all') {
      deptModifier = departmentFilter === activeDoctor.department.toLowerCase() ? 1.0 : 0.4;
    }

    const total = Math.round(data.performanceSummary.totalConsultations * multiplier * typeModifier * deptModifier);
    const completed = Math.round(data.performanceSummary.completedAppointments * multiplier * typeModifier * deptModifier);
    const cancelled = Math.round(data.performanceSummary.cancelledAppointments * multiplier * typeModifier * deptModifier);
    
    let satisfaction = parseFloat(data.performanceSummary.satisfactionScore);
    if (filterType === 'video') satisfaction = Math.min(5.0, satisfaction + 0.1);
    if (filterType === 'audio') satisfaction = Math.max(1.0, satisfaction - 0.2);

    let avgDuration = data.performanceSummary.avgConsultationDuration;
    if (filterType === 'video') avgDuration = '18 min';
    if (filterType === 'in-person') avgDuration = '26 min';
    if (filterType === 'audio') avgDuration = '12 min';

    let followUp = data.performanceSummary.followUpSuccessRate;
    if (filterType === 'video') followUp = '91.8%';
    if (filterType === 'audio') followUp = '88.5%';

    return [
      { title: 'Total Consultations', value: total.toLocaleString(), icon: Users, color: 'bg-blue-500', trend: '+12.5%', positive: true },
      { title: 'Completed', value: completed.toLocaleString(), icon: CheckCircle2, color: 'bg-emerald-500', trend: '+8.2%', positive: true },
      { title: 'Cancelled', value: cancelled, icon: XCircle, color: 'bg-red-500', trend: '-3.1%', positive: true },
      { title: 'Satisfaction Score', value: `${satisfaction.toFixed(1)}/5`, icon: Star, color: 'bg-amber-500', trend: '+0.3', positive: true },
      { title: 'Avg Duration', value: avgDuration, icon: Clock, color: 'bg-purple-500', trend: '-2 min', positive: true },
      { title: 'Follow-Up Rate', value: followUp, icon: RefreshCw, color: 'bg-brand-500', trend: '+1.8%', positive: true },
    ];
  };

  const summaryCards = getSummaryCards();

  // Dynamic daily consultation calculations
  const getDailyData = () => {
    if (dateRange === 'today') {
      return [
        { day: '09:00', consultations: 4, completed: 4, cancelled: 0 },
        { day: '11:00', consultations: 6, completed: 5, cancelled: 1 },
        { day: '13:00', consultations: 3, completed: 3, cancelled: 0 },
        { day: '15:00', consultations: 5, completed: 4, cancelled: 1 },
        { day: '17:00', consultations: 2, completed: 2, cancelled: 0 },
      ];
    }
    
    let baseDaily = [...data.dailyPerformance];
    let factor = 1;
    if (filterType === 'video') factor = 0.35;
    else if (filterType === 'in-person') factor = 0.5;
    else if (filterType === 'audio') factor = 0.15;

    if (departmentFilter !== 'all') {
      factor *= departmentFilter === activeDoctor.department.toLowerCase() ? 1.0 : 0.4;
    }

    return baseDaily.map(d => ({
      ...d,
      completed: Math.round(d.completed * factor),
      cancelled: Math.round(d.cancelled * factor)
    }));
  };

  // Dynamic weekly trends calculations
  const getWeeklyTrends = () => {
    if (dateRange === 'today') {
      return [{ week: 'Today', appointments: 18, followUps: 6, newPatients: 4 }];
    }
    if (dateRange === 'this-week') {
      return [
        { week: 'Mon', appointments: 12, followUps: 4, newPatients: 3 },
        { week: 'Tue', appointments: 15, followUps: 5, newPatients: 2 },
        { week: 'Wed', appointments: 11, followUps: 3, newPatients: 4 },
        { week: 'Thu', appointments: 14, followUps: 4, newPatients: 3 },
        { week: 'Fri', appointments: 16, followUps: 5, newPatients: 4 },
        { week: 'Sat', appointments: 8, followUps: 2, newPatients: 2 },
        { week: 'Sun', appointments: 4, followUps: 1, newPatients: 1 },
      ];
    }
    return data.weeklyTrends;
  };

  // Dynamic monthly reports calculations
  const getMonthlyReports = () => {
    if (dateRange === 'this-quarter') {
      return data.monthlyReports.slice(-3);
    }
    return data.monthlyReports;
  };

  // Dynamic consultation completion rate calculations
  const getConsultationCompletion = () => {
    const compVal = parseInt(String(summaryCards[1].value).replace(/,/g, '')) || 0;
    const cancVal = parseInt(String(summaryCards[2].value).replace(/,/g, '')) || 0;
    return [
      { name: 'Completed', value: compVal, color: '#22c55e' },
      { name: 'Cancelled', value: cancVal, color: '#ef4444' },
    ];
  };

  const consultationCompletionData = getConsultationCompletion();

  // Dynamic activity filter, search, sort
  const getFilteredActivity = () => {
    let list = [...data.recentActivity];

    // Filter by department
    if (departmentFilter !== 'all') {
      const deptActivityMap = {
        cardiology: [1, 2, 4, 7],
        neurology: [3, 5],
        orthopedics: [6, 8],
        pediatrics: [1, 5, 8],
        dermatology: [2, 4],
      };
      const allowedIds = deptActivityMap[departmentFilter] || [];
      list = list.filter(item => allowedIds.includes(item.id));
    }

    // Filter by type
    if (filterType !== 'all') {
      list = list.filter(item => {
        if (filterType === 'video') return item.description.toLowerCase().includes('video') || item.type === 'consultation';
        if (filterType === 'in-person') return item.type === 'treatment' || (item.type === 'consultation' && !item.description.toLowerCase().includes('video'));
        if (filterType === 'audio') return item.type === 'followup' || item.description.toLowerCase().includes('call');
        return true;
      });
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.description.toLowerCase().includes(query) || 
        item.patient.toLowerCase().includes(query)
      );
    }

    // Sort By
    if (sortBy === 'rating') {
      const statusOrder = { completed: 1, scheduled: 2, missed: 3 };
      list.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
    } else if (sortBy === 'consultations') {
      list.sort((a, b) => (a.type === 'consultation' ? -1 : 1));
    } else if (sortBy === 'efficiency') {
      list.sort((a, b) => (a.status === 'completed' ? -1 : 1));
    } else {
      list.sort((a, b) => b.id - a.id);
    }

    return list;
  };

  const filteredActivity = getFilteredActivity();

  // ==========================================
  // ACTION HANDLERS
  // ==========================================

  // Refresh Data simulated action
  const handleRefreshData = () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    addToast('Fetching latest healthcare analytics...', 'loading', 900);

    setTimeout(() => {
      setIsRefreshing(false);
      setData((prev) => {
        const randomize = (val, minRange = -0.05, maxRange = 0.05) => {
          const factor = 1 + (Math.random() * (maxRange - minRange) + minRange);
          return Math.round(val * factor);
        };

        const newSummary = {
          totalConsultations: randomize(prev.performanceSummary.totalConsultations),
          completedAppointments: randomize(prev.performanceSummary.completedAppointments),
          cancelledAppointments: randomize(prev.performanceSummary.cancelledAppointments, -0.1, 0.1),
          satisfactionScore: parseFloat(Math.min(5.0, Math.max(4.0, prev.performanceSummary.satisfactionScore + (Math.random() * 0.2 - 0.1))).toFixed(1)),
          avgConsultationDuration: `${randomize(parseInt(prev.performanceSummary.avgConsultationDuration)) || 22} min`,
          followUpSuccessRate: `${Math.min(100, Math.max(50, (randomize(parseFloat(prev.performanceSummary.followUpSuccessRate) * 10) / 10))).toFixed(1)}%`,
        };

        const newDaily = prev.dailyPerformance.map(d => ({
          ...d,
          completed: randomize(d.completed),
          cancelled: randomize(d.cancelled, -0.15, 0.15),
        }));

        const newWeekly = prev.weeklyTrends.map(w => ({
          ...w,
          appointments: randomize(w.appointments),
          followUps: randomize(w.followUps),
          newPatients: randomize(w.newPatients),
        }));

        const newMonthly = prev.monthlyReports.map(m => ({
          ...m,
          consultations: randomize(m.consultations),
          revenue: randomize(m.revenue),
        }));

        const newPatientFeedback = prev.patientFeedback.map(f => ({
          ...f,
          count: randomize(f.count)
        }));

        return {
          ...prev,
          performanceSummary: newSummary,
          dailyPerformance: newDaily,
          weeklyTrends: newWeekly,
          monthlyReports: newMonthly,
          patientFeedback: newPatientFeedback,
        };
      });
      addToast('Data successfully refreshed from clinical metrics server!', 'success');
    }, 900);
  };

  // Export Analytics simulated download
  const handleExportAnalytics = () => {
    addToast('Preparing CSV analytics export...', 'loading', 800);
    
    setTimeout(() => {
      const headers = ['Metric', 'Value'];
      const rows = [
        ['Doctor Name', activeDoctor.name],
        ['Department', activeDoctor.department],
        ['Employee ID', activeDoctor.employeeId],
        ['Total Consultations', summaryCards[0].value],
        ['Completed Appointments', summaryCards[1].value],
        ['Cancelled Appointments', summaryCards[2].value],
        ['Satisfaction Score', summaryCards[3].value],
        ['Avg Consultation Duration', summaryCards[4].value],
        ['Follow-Up Success Rate', summaryCards[5].value],
        [],
        ['Daily Performance - Interval/Day', 'Completed', 'Cancelled'],
        ...getDailyData().map(d => [d.day, d.completed, d.cancelled]),
        [],
        ['Weekly Trends - Week', 'Appointments', 'Follow-Ups', 'New Patients'],
        ...getWeeklyTrends().map(w => [w.week, w.appointments, w.followUps, w.newPatients]),
        [],
        ['Monthly Consultation Reports - Month', 'Consultations', 'Revenue (INR)'],
        ...getMonthlyReports().map(m => [m.month, m.consultations, m.revenue])
      ];

      const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
        + rows.map(e => e.map(val => `"${val !== undefined ? String(val).replace(/"/g, '""') : ''}"`).join(",")).join("\n");
      
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `${activeDoctor.name.replace(/\s+/g, '_')}_analytics_export.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      addToast('Success! Analytics exported as CSV file.', 'success');
    }, 800);
  };

  // Download detailed performance report as plain text
  const handleDownloadReport = () => {
    addToast('Preparing detailed executive report...', 'loading', 800);

    setTimeout(() => {
      const reportText = `==================================================
DOCTOR PERFORMANCE EXECUTIVE REPORT
==================================================
Report Generated: ${new Date().toLocaleString('en-IN')}
Doctor Profile:
- Name: ${activeDoctor.name}
- Department: ${activeDoctor.department}
- Employee ID: ${activeDoctor.employeeId}
- Experience: ${activeDoctor.experience}
- Overall Rating: ${activeDoctor.overallRating} / 5.0
- Status: ${activeDoctor.performanceStatus}

Current Filter Configuration:
- Date Range: ${dateRange}
- Consultation Type: ${filterType}
- Department Filter: ${departmentFilter}
- Sort Configuration: ${sortBy}

Executive Performance Metrics:
- Total Consultations: ${summaryCards[0].value}
- Completed Consultations: ${summaryCards[1].value}
- Cancelled Consultations: ${summaryCards[2].value}
- Average Consultation Rating: ${summaryCards[3].value}
- Average Session Duration: ${summaryCards[4].value}
- Patient Follow-Up Success Rate: ${summaryCards[5].value}

Recent Departmental comparison:
${data.departmentComparison.map(dept => `- ${dept.department}: Score ${dept.score}%, Consultations ${dept.consultations}`).join('\n')}

Key Insights:
${data.performanceInsights.map(insight => `- ${insight.label}: ${insight.value} (Change: ${insight.change})`).join('\n')}

AI-Powered Performance Suggestions:
${data.performanceSuggestions.map(s => `[${s.priority.toUpperCase()}] ${s.title}: ${s.description} (Est. Impact: ${s.impact})`).join('\n')}

--------------------------------------------------
Disclaimer: This platform only connects buyers and sellers.
This report is generated for healthcare practice analytics.
==================================================`;

      const element = document.createElement("a");
      const file = new Blob([reportText], {type: 'text/plain;charset=utf-8'});
      element.href = URL.createObjectURL(file);
      element.download = `${activeDoctor.name.replace(/\s+/g, '_')}_performance_report.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      addToast('Success! Performance Report text downloaded.', 'success');
    }, 800);
  };

  // Open the printable scorecard modal
  const handleGenerateReport = () => {
    addToast('Generating executive scorecard...', 'loading', 600);
    setTimeout(() => {
      setReportModalOpen(true);
    }, 600);
  };

  return (
    <div className="performance-page space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* ===== Doctor Header Section ===== */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm rounded-xl animate-fade-in">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-xl bg-orange-100 flex items-center justify-center text-xl font-bold text-brand-600 flex-shrink-0">
              {activeDoctor.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            {/* Info */}
            <div className="text-center sm:text-left space-y-1">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800">{activeDoctor.name}</h1>
                <Badge variant={activeDoctor.performanceStatus === 'Excellent' ? 'success' : 'warning'}>
                  <Activity className="w-3 h-3 mr-1" />
                  {activeDoctor.performanceStatus}
                </Badge>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {activeDoctor.department}
                </span>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {activeDoctor.experience}
                </span>
                <span className="text-gray-300">•</span>
                <span>ID: {activeDoctor.employeeId}</span>
              </div>
            </div>
          </div>
          
          {/* Rating + Last Updated */}
          <div className="flex flex-col items-center lg:items-end gap-1.5 w-full lg:w-auto border-t lg:border-t-0 pt-4 lg:pt-0">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold text-gray-800">{activeDoctor.overallRating}</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => {
                  const doctorFullStars = Math.floor(activeDoctor.overallRating);
                  const doctorHasHalf = activeDoctor.overallRating % 1 >= 0.5;
                  return (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < doctorFullStars
                          ? 'text-amber-400 fill-amber-400'
                          : i === doctorFullStars && doctorHasHalf
                            ? 'text-amber-400 fill-amber-200'
                            : 'text-gray-200'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
            <span className="text-xs text-gray-400">
              Last updated: {formatLastUpdated(activeDoctor.lastUpdated)}
            </span>
          </div>
        </div>
      </Card>

      {/* ===== CTA Buttons ===== */}
      <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.05s' }}>
        <button
          onClick={handleGenerateReport}
          className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md border border-brand-500"
        >
          <FileText className="w-4 h-4" />
          Generate Performance Report
        </button>
        <button
          onClick={handleExportAnalytics}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer shadow-sm"
        >
          <FileText className="w-4 h-4 text-gray-500" />
          Export Analytics
        </button>
        <button
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer shadow-sm"
        >
          <Download className="w-4 h-4 text-gray-500" />
          Download Report
        </button>
        <button
          onClick={handleRefreshData}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer disabled:opacity-50 shadow-sm"
        >
          <RefreshCw className={`w-4 h-4 text-gray-500 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh Data
        </button>
      </div>

      {/* ===== Search & Filters ===== */}
      <div className="relative z-30 flex flex-wrap items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-semibold text-gray-600">Filters:</span>
        </div>
        <Select
          value={dateRange}
          onChange={(val) => setDateRange(val)}
          options={[
            { value: "today", label: "Today" },
            { value: "this-week", label: "This Week" },
            { value: "this-month", label: "This Month" },
            { value: "this-quarter", label: "This Quarter" },
            { value: "custom", label: "Custom Range" },
          ]}
          className="min-w-[140px]"
        />
        <Select
          value={filterType}
          onChange={(val) => setFilterType(val)}
          options={[
            { value: "all", label: "All Types" },
            { value: "video", label: "Video" },
            { value: "in-person", label: "In-Person" },
            { value: "audio", label: "Audio" },
          ]}
          className="min-w-[120px]"
        />
        <Select
          value={departmentFilter}
          onChange={(val) => setDepartmentFilter(val)}
          options={[
            { value: "all", label: "All Departments" },
            { value: "cardiology", label: "Cardiology" },
            { value: "neurology", label: "Neurology" },
            { value: "orthopedics", label: "Orthopedics" },
            { value: "pediatrics", label: "Pediatrics" },
            { value: "dermatology", label: "Dermatology" },
          ]}
          className="min-w-[150px]"
        />
        <Select
          value={sortBy}
          onChange={(val) => setSortBy(val)}
          options={[
            { value: "latest", label: "Sort: Latest" },
            { value: "rating", label: "Sort: Rating" },
            { value: "consultations", label: "Sort: Consultations" },
            { value: "efficiency", label: "Sort: Efficiency" },
          ]}
          className="min-w-[160px]"
        />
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
            <BarChart data={getDailyData()}>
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
            <LineChart data={getWeeklyTrends()}>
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
            <AreaChart data={getMonthlyReports()}>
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
                data={consultationCompletionData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {consultationCompletionData.map((entry) => (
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
          <AreaChart data={data.patientFeedbackAnalytics}>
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
            {filteredActivity.length > 0 ? (
              filteredActivity.map((item) => {
                const Icon = getActivityIcon(item.type);
                const colorClass = getActivityColor(item.status);
                return (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-default animate-fade-in">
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
              })
            ) : (
              <EmptyState
                icon={SearchX}
                title="No activity logs found"
                description="No recent activity items match your search queries or filter attributes."
              />
            )}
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
            {data.performanceInsights.map((insight) => (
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
            {data.departmentComparison.map((dept) => {
              const isSelected = departmentFilter !== 'all' && dept.department.toLowerCase() === departmentFilter.toLowerCase();
              return (
                <div key={dept.department} className={`flex items-center gap-4 group p-2 rounded-lg transition-all duration-300 ${isSelected ? 'bg-orange-50/50 border border-orange-100' : 'border border-transparent'}`}>
                  <span className={`text-sm font-semibold w-28 flex-shrink-0 ${isSelected ? 'text-brand-600 font-bold' : 'text-gray-700'}`}>{dept.department}</span>
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 group-hover:opacity-90 ${
                        isSelected ? 'bg-brand-500' : 'bg-gradient-to-r from-blue-500 to-brand-500'
                      }`}
                      style={{ width: `${dept.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-800 w-12 text-right">{dept.score}%</span>
                  <span className="text-xs text-gray-400 w-20 text-right">{dept.consultations} consults</span>
                </div>
              );
            })}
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
            {data.patientFeedback.map((fb) => {
              const maxCount = Math.max(...data.patientFeedback.map(f => f.count));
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
            {data.performanceSuggestions.map((suggestion) => (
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

      {/* ===== Executive Performance Report Modal ===== */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Executive Performance Scorecard"
        size="lg"
      >
        <div className="print-report-container space-y-6">
          <style>{`
            @media print {
              body * {
                visibility: hidden;
              }
              .print-report-container, .print-report-container * {
                visibility: visible;
              }
              .print-report-container {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0 !important;
                padding: 15px !important;
                box-shadow: none !important;
                border: none !important;
                background: white !important;
                color: black !important;
              }
              .no-print {
                display: none !important;
              }
            }
          `}</style>

          {/* Report Header */}
          <div className="border-b border-gray-100 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">Clinical Performance Audit</span>
              <h2 className="text-2xl font-bold text-gray-800 mt-1">{activeDoctor.name}</h2>
              <p className="text-xs text-gray-500 mt-0.5">{activeDoctor.department} Department • {activeDoctor.experience} Experience • ID: {activeDoctor.employeeId}</p>
            </div>
            <div className="sm:text-right flex flex-col sm:items-end gap-1 flex-shrink-0">
              <Badge variant={activeDoctor.performanceStatus === 'Excellent' ? 'success' : 'warning'} className="text-xs px-2.5 py-0.5 w-fit">
                {activeDoctor.performanceStatus}
              </Badge>
              <p className="text-[10px] text-gray-400 mt-1.5">Audit Date: {new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">Key Metrics Overview ({dateRange.replace('-', ' ')})</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {summaryCards.map((card) => (
                <div key={card.title} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block leading-none">{card.title}</span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-base font-bold text-gray-800">{card.value}</span>
                    <span className="text-[9px] text-emerald-500 font-bold">{card.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Text / Assessment */}
          <div className="bg-orange-50/40 border border-orange-100/50 p-4 rounded-xl">
            <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-brand-500" />
              Executive Practice Assessment
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed mt-2">
              Dr. {activeDoctor.name.split(' ').slice(-1)[0]} continues to maintain an <strong>{activeDoctor.performanceStatus}</strong> service level within the {activeDoctor.department} wing. Total consultations mapped to this timeframe is <strong>{summaryCards[0].value}</strong> sessions, showcasing a patient satisfaction index of <strong>{summaryCards[3].value}</strong> out of 5.0. Follow-up appointments are tracking strongly at <strong>{summaryCards[5].value}</strong>, meeting the hospital's benchmark standards.
            </p>
          </div>

          {/* Insights List */}
          <div>
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Performance Diagnostics</h3>
            <div className="space-y-1.5 border border-gray-100 rounded-lg overflow-hidden bg-white">
              {data.performanceInsights.map((insight, index) => (
                <div key={index} className="flex justify-between items-center text-xs p-2.5 border-b border-gray-50 last:border-b-0 hover:bg-gray-50/50 transition-colors">
                  <span className="font-semibold text-gray-500">{insight.label}</span>
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-gray-700">{insight.value}</span>
                    <span className="text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">{insight.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-100 no-print">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2 bg-brand-500 text-white text-xs font-semibold rounded-lg hover:bg-orange-600 transition-colors cursor-pointer shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Report
            </button>
            <button
              onClick={handleExportAnalytics}
              className="flex items-center gap-1.5 px-4 py-2 bg-white text-gray-700 text-xs font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-gray-400" />
              Download CSV
            </button>
            <button
              onClick={() => setReportModalOpen(false)}
              className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* ===== Sleek Notification Toast Container ===== */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 pointer-events-none max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-3.5 rounded-xl shadow-lg border text-xs font-semibold flex items-center justify-between gap-3 pointer-events-auto animate-slide-up transition-all duration-300 ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                : toast.type === 'error'
                  ? 'bg-rose-50 border-rose-100 text-rose-800'
                  : toast.type === 'loading'
                    ? 'bg-blue-50/95 backdrop-blur-sm border-blue-100 text-blue-800 shadow-blue-50/10'
                    : 'bg-amber-50 border-amber-100 text-amber-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === 'loading' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
              ) : toast.type === 'success' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              )}
              <span className="leading-snug">{toast.message}</span>
            </div>
            <button
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="text-gray-400 hover:text-gray-600 transition-colors ml-auto cursor-pointer leading-none text-base"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

