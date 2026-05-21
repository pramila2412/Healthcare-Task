/**
 * Mock data for Doctor Earnings & Payout page
 */

export const doctorEarningsProfile = {
  name: 'Dr. Pramila Sharma',
  department: 'Cardiology',
  totalEarnings: 284500,
  currentMonthRevenue: 53000,
  payoutStatus: 'Up to Date',
  lastUpdated: '2026-05-21T10:30:00',
};

export const earningsSummary = {
  totalRevenue: 284500,
  consultationEarnings: 215000,
  pendingPayments: 32500,
  completedPayouts: 237000,
  refundAmounts: 4200,
  monthlyBonus: 15000,
};

export const dailyEarnings = [
  { day: 'Mon', earnings: 8500, consultations: 18 },
  { day: 'Tue', earnings: 10200, consultations: 22 },
  { day: 'Wed', earnings: 7800, consultations: 15 },
  { day: 'Thu', earnings: 9600, consultations: 20 },
  { day: 'Fri', earnings: 11500, consultations: 24 },
  { day: 'Sat', earnings: 6200, consultations: 12 },
  { day: 'Sun', earnings: 3000, consultations: 6 },
];

export const weeklyRevenue = [
  { week: 'Week 1', revenue: 42000, payouts: 38000 },
  { week: 'Week 2', revenue: 46000, payouts: 44500 },
  { week: 'Week 3', revenue: 38500, payouts: 36000 },
  { week: 'Week 4', revenue: 51000, payouts: 48000 },
];

export const monthlyPayouts = [
  { month: 'Jan', revenue: 42000, payout: 39000 },
  { month: 'Feb', revenue: 46500, payout: 44000 },
  { month: 'Mar', revenue: 44250, payout: 42000 },
  { month: 'Apr', revenue: 51000, payout: 48500 },
  { month: 'May', revenue: 48000, payout: 45000 },
  { month: 'Jun', revenue: 53000, payout: 50000 },
];

export const revenueBreakdown = [
  { name: 'Video Consultation', value: 95000, color: '#3b82f6' },
  { name: 'In-Person Visit', value: 72000, color: '#f97316' },
  { name: 'Audio Consultation', value: 35000, color: '#8b5cf6' },
  { name: 'Follow-Up', value: 13000, color: '#22c55e' },
];

export const payoutHistory = [
  {
    id: 'TXN-2026-001',
    consultationCount: 45,
    paymentDate: '2026-05-15',
    paymentMethod: 'Bank Transfer',
    amount: 48500,
    status: 'Paid',
  },
  {
    id: 'TXN-2026-002',
    consultationCount: 38,
    paymentDate: '2026-05-08',
    paymentMethod: 'UPI',
    amount: 42000,
    status: 'Paid',
  },
  {
    id: 'TXN-2026-003',
    consultationCount: 42,
    paymentDate: '2026-05-01',
    paymentMethod: 'Bank Transfer',
    amount: 44500,
    status: 'Paid',
  },
  {
    id: 'TXN-2026-004',
    consultationCount: 28,
    paymentDate: '2026-05-18',
    paymentMethod: 'UPI',
    amount: 32500,
    status: 'Pending',
  },
  {
    id: 'TXN-2026-005',
    consultationCount: 35,
    paymentDate: '2026-05-19',
    paymentMethod: 'Bank Transfer',
    amount: 38000,
    status: 'Processing',
  },
  {
    id: 'TXN-2026-006',
    consultationCount: 12,
    paymentDate: '2026-04-28',
    paymentMethod: 'UPI',
    amount: 4200,
    status: 'Failed',
  },
  {
    id: 'TXN-2026-007',
    consultationCount: 50,
    paymentDate: '2026-04-15',
    paymentMethod: 'Bank Transfer',
    amount: 52000,
    status: 'Paid',
  },
  {
    id: 'TXN-2026-008',
    consultationCount: 32,
    paymentDate: '2026-04-08',
    paymentMethod: 'UPI',
    amount: 35500,
    status: 'Paid',
  },
];

export const payoutDetails = {
  bankName: 'State Bank of India',
  accountNumber: '****6789',
  ifsc: 'SBIN0001234',
  upiId: 'dr.pramila@upi',
  taxDeduction: 14225,
  incentives: 15000,
  refunds: 4200,
};

export const departmentRevenue = [
  { department: 'Cardiology', revenue: 95000 },
  { department: 'General', revenue: 72000 },
  { department: 'Neurology', revenue: 55000 },
  { department: 'Pediatrics', revenue: 42000 },
  { department: 'Dermatology', revenue: 20500 },
];

export const monthlyEarningsTrend = [
  { month: 'Jan', earnings: 42000, target: 40000 },
  { month: 'Feb', earnings: 46500, target: 42000 },
  { month: 'Mar', earnings: 44250, target: 44000 },
  { month: 'Apr', earnings: 51000, target: 46000 },
  { month: 'May', earnings: 48000, target: 48000 },
  { month: 'Jun', earnings: 53000, target: 50000 },
];
