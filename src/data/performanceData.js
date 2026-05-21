/**
 * Mock data for Doctor Performance Analytics page
 */

export const doctorProfile = {
  name: 'Dr. Pramila Sharma',
  department: 'Cardiology',
  performanceStatus: 'Excellent',
  overallRating: 4.8,
  lastUpdated: '2026-05-21T10:30:00',
  avatar: null,
  employeeId: 'DOC-1024',
  experience: '12 Years',
};

export const performanceSummary = {
  totalConsultations: 1248,
  completedAppointments: 1180,
  cancelledAppointments: 68,
  satisfactionScore: 4.8,
  avgConsultationDuration: '22 min',
  followUpSuccessRate: '94.2%',
};

export const dailyPerformance = [
  { day: 'Mon', consultations: 18, completed: 16, cancelled: 2 },
  { day: 'Tue', consultations: 22, completed: 20, cancelled: 2 },
  { day: 'Wed', consultations: 15, completed: 14, cancelled: 1 },
  { day: 'Thu', consultations: 20, completed: 19, cancelled: 1 },
  { day: 'Fri', consultations: 24, completed: 22, cancelled: 2 },
  { day: 'Sat', consultations: 12, completed: 11, cancelled: 1 },
  { day: 'Sun', consultations: 6, completed: 6, cancelled: 0 },
];

export const weeklyTrends = [
  { week: 'Week 1', appointments: 82, followUps: 24, newPatients: 18 },
  { week: 'Week 2', appointments: 78, followUps: 28, newPatients: 15 },
  { week: 'Week 3', appointments: 90, followUps: 22, newPatients: 22 },
  { week: 'Week 4', appointments: 95, followUps: 30, newPatients: 20 },
];

export const monthlyReports = [
  { month: 'Jan', consultations: 280, revenue: 42000 },
  { month: 'Feb', consultations: 310, revenue: 46500 },
  { month: 'Mar', consultations: 295, revenue: 44250 },
  { month: 'Apr', consultations: 340, revenue: 51000 },
  { month: 'May', consultations: 320, revenue: 48000 },
  { month: 'Jun', consultations: 360, revenue: 54000 },
];

export const consultationCompletion = [
  { name: 'Completed', value: 1180, color: '#22c55e' },
  { name: 'Cancelled', value: 68, color: '#ef4444' },
];

export const departmentComparison = [
  { department: 'Cardiology', score: 92, consultations: 320 },
  { department: 'Neurology', score: 88, consultations: 280 },
  { department: 'Orthopedics', score: 85, consultations: 250 },
  { department: 'Pediatrics', score: 90, consultations: 310 },
  { department: 'Dermatology', score: 87, consultations: 200 },
];

export const recentActivity = [
  { id: 1, type: 'consultation', description: 'Completed consultation with Ravi Kumar', time: '10 min ago', status: 'completed', patient: 'Ravi Kumar' },
  { id: 2, type: 'treatment', description: 'Treatment plan updated for Anita Desai', time: '25 min ago', status: 'completed', patient: 'Anita Desai' },
  { id: 3, type: 'missed', description: 'Missed appointment — patient Vijay Singh did not show up', time: '1 hr ago', status: 'missed', patient: 'Vijay Singh' },
  { id: 4, type: 'followup', description: 'Follow-up scheduled with Meera Patel', time: '2 hrs ago', status: 'scheduled', patient: 'Meera Patel' },
  { id: 5, type: 'notes', description: 'Consultation notes updated for Arjun Reddy', time: '3 hrs ago', status: 'completed', patient: 'Arjun Reddy' },
  { id: 6, type: 'consultation', description: 'Video consultation with Sneha Gupta', time: '3.5 hrs ago', status: 'completed', patient: 'Sneha Gupta' },
  { id: 7, type: 'followup', description: 'Follow-up call completed with Rajesh Nair', time: '4 hrs ago', status: 'completed', patient: 'Rajesh Nair' },
  { id: 8, type: 'missed', description: 'Patient Kavitha Rao rescheduled appointment', time: '5 hrs ago', status: 'missed', patient: 'Kavitha Rao' },
];

export const performanceInsights = [
  { label: 'Top Department', value: 'Cardiology', change: '+5%' },
  { label: 'Consultation Efficiency', value: '94.5%', change: '+2.1%' },
  { label: 'Patient Retention', value: '87.3%', change: '+3.8%' },
  { label: 'Appointment Completion', value: '95.4%', change: '+1.2%' },
];

export const patientFeedback = [
  { rating: 5, count: 520, label: 'Excellent' },
  { rating: 4, count: 380, label: 'Good' },
  { rating: 3, count: 120, label: 'Average' },
  { rating: 2, count: 40, label: 'Below Average' },
  { rating: 1, count: 12, label: 'Poor' },
];

export const patientFeedbackAnalytics = [
  { month: 'Jan', positive: 85, neutral: 10, negative: 5 },
  { month: 'Feb', positive: 88, neutral: 8, negative: 4 },
  { month: 'Mar', positive: 82, neutral: 12, negative: 6 },
  { month: 'Apr', positive: 90, neutral: 7, negative: 3 },
  { month: 'May', positive: 92, neutral: 5, negative: 3 },
  { month: 'Jun', positive: 91, neutral: 6, negative: 3 },
];

export const performanceSuggestions = [
  { id: 1, title: 'Reduce Wait Time', description: 'Average wait time is 12 min. Target: under 8 min for better patient satisfaction.', priority: 'high', impact: 'Patient Satisfaction +5%' },
  { id: 2, title: 'Improve Follow-Up Rate', description: 'Schedule automated reminders to increase follow-up compliance to 97%.', priority: 'medium', impact: 'Retention +3%' },
  { id: 3, title: 'Optimize Consultation Duration', description: 'Streamline intake forms to reduce avg. duration from 22 min to 18 min.', priority: 'low', impact: 'Efficiency +8%' },
  { id: 4, title: 'Increase Video Consults', description: 'Only 35% of consultations are video. Aim for 50% to improve reach.', priority: 'medium', impact: 'Revenue +12%' },
];
