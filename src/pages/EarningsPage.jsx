import { useState } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ChartWrapper } from '../components/ui/ChartWrapper';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area
} from 'recharts';
import {
  DollarSign, TrendingUp, Clock, CheckCircle2, AlertCircle, Gift,
  Download, FileText, RefreshCw, Filter, Search, CreditCard, Building2, ArrowUpRight, ArrowDownRight,
  Stethoscope, Wallet, Landmark, Receipt, Settings, BarChart3, PieChart as PieChartIcon, Activity
} from 'lucide-react';
import {
  doctorEarningsProfile, earningsSummary, dailyEarnings, weeklyRevenue, monthlyPayouts,
  revenueBreakdown, payoutHistory, payoutDetails, departmentRevenue, monthlyEarningsTrend
} from '../data/earningsData';
import { formatNumber, formatDate } from '../utils/helpers';
import './EarningsPage.scss';

const statusColors = {
  Paid: 'success',
  Pending: 'warning',
  Processing: 'info',
  Failed: 'danger',
};

export function EarningsPage() {
  const [dateRange, setDateRange] = useState('this-month');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const summaryCards = [
    { title: 'Total Revenue', value: `₹${formatNumber(earningsSummary.totalRevenue)}`, icon: DollarSign, color: 'bg-blue-500', trend: '+14.2%', positive: true },
    { title: 'Consultation Earnings', value: `₹${formatNumber(earningsSummary.consultationEarnings)}`, icon: Wallet, color: 'bg-emerald-500', trend: '+11.8%', positive: true },
    { title: 'Pending Payments', value: `₹${formatNumber(earningsSummary.pendingPayments)}`, icon: Clock, color: 'bg-amber-500', trend: '3 pending', positive: false },
    { title: 'Completed Payouts', value: `₹${formatNumber(earningsSummary.completedPayouts)}`, icon: CheckCircle2, color: 'bg-brand-500', trend: '+9.5%', positive: true },
    { title: 'Refunds', value: `₹${formatNumber(earningsSummary.refundAmounts)}`, icon: AlertCircle, color: 'bg-red-500', trend: '-1.2%', positive: false },
    { title: 'Monthly Bonus', value: `₹${formatNumber(earningsSummary.monthlyBonus)}`, icon: Gift, color: 'bg-purple-500', trend: '+5K', positive: true },
  ];

  const filteredPayouts = payoutHistory
    .filter((p) => {
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchesSearch = searchQuery === '' || p.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.paymentDate) - new Date(a.paymentDate);
      } else if (sortBy === 'oldest') {
        return new Date(a.paymentDate) - new Date(b.paymentDate);
      } else if (sortBy === 'amount-high') {
        return b.amount - a.amount;
      } else if (sortBy === 'amount-low') {
        return a.amount - b.amount;
      }
      return 0;
    });

  const formatLastUpdated = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div className="earnings-page space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* ===== Doctor Header Section ===== */}
      <Card className="p-6 bg-white border border-gray-200 shadow-sm rounded-xl animate-fade-in">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center text-xl font-bold text-emerald-600 flex-shrink-0">
              {doctorEarningsProfile.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            {/* Info */}
            <div className="text-center sm:text-left space-y-1">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800">{doctorEarningsProfile.name}</h1>
                <Badge variant={doctorEarningsProfile.payoutStatus === 'Up to Date' ? 'success' : 'warning'}>
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  {doctorEarningsProfile.payoutStatus}
                </Badge>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {doctorEarningsProfile.department}
                </span>
              </div>
            </div>
          </div>
          
          {/* Revenue + Last Updated */}
          <div className="flex flex-col items-center lg:items-end gap-1.5 w-full lg:w-auto border-t lg:border-t-0 pt-4 lg:pt-0">
            <div className="flex flex-col items-center lg:items-end">
              <span className="text-xs text-gray-500 uppercase font-semibold tracking-wide">Current Month Revenue</span>
              <span className="text-2xl font-bold text-gray-800">₹{formatNumber(doctorEarningsProfile.currentMonthRevenue)}</span>
            </div>
            <span className="text-xs text-gray-400">
              Last updated: {formatLastUpdated(doctorEarningsProfile.lastUpdated)}
            </span>
          </div>
        </div>
      </Card>

      {/* ===== CTA Buttons ===== */}
      <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.05s' }}>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md">
          <Download className="w-4 h-4" />
          Download Earnings Report
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <FileText className="w-4 h-4" />
          Export Revenue Data
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <Settings className="w-4 h-4" />
          Update Payment Details
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer text-emerald-600 border-emerald-200 hover:bg-emerald-50">
          <CreditCard className="w-4 h-4" />
          Request Payout
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer">
          <RefreshCw className="w-4 h-4" />
          Refresh Analytics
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
          <option value="this-month">This Month</option>
          <option value="last-month">Last Month</option>
          <option value="this-quarter">This Quarter</option>
          <option value="this-year">This Year</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="all">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Failed">Failed</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
        >
          <option value="latest">Sort: Latest Payout</option>
          <option value="oldest">Sort: Oldest Payout</option>
          <option value="amount-high">Sort: Amount (High-Low)</option>
          <option value="amount-low">Sort: Amount (Low-High)</option>
        </select>
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search Transaction ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>
      </div>

      {/* ===== Summary Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {summaryCards.map((card, index) => (
          <Card key={card.title} className="p-5 hover:shadow-md transition-all duration-300 animate-slide-up group" style={{ animationDelay: `${index * 0.05 + 0.15}s` }}>
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${card.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold flex items-center gap-0.5 ${card.positive ? 'text-emerald-500' : 'text-amber-500'}`}>
                {card.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.trend}
              </span>
            </div>
            <p className="text-xl font-bold text-gray-800">{card.value}</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">{card.title}</p>
          </Card>
        ))}
      </div>

      {/* ===== Earnings Analytics Row 1 ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Daily Earnings Overview" subtitle="Earnings vs Consultations" icon={<TrendingUp className="w-4 h-4 text-gray-400" />}>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyEarnings}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line yAxisId="left" type="monotone" dataKey="earnings" name="Earnings (₹)" stroke="#f97316" strokeWidth={2.5} dot={{ r: 4, fill: '#f97316' }} />
              <Line yAxisId="right" type="monotone" dataKey="consultations" name="Consultations" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Weekly Revenue Trends" subtitle="Revenue generated vs Payouts issued" icon={<BarChart3 className="w-4 h-4 text-gray-400" />}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="week" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(value) => [`₹${formatNumber(value)}`]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
              <Bar dataKey="payouts" fill="#22c55e" name="Payouts" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ===== Earnings Analytics Row 2 ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Monthly Earnings vs Targets" subtitle="6-month revenue projection" icon={<Activity className="w-4 h-4 text-gray-400" />}>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyEarningsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(value) => [`₹${formatNumber(value)}`]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="earnings" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} strokeWidth={2.5} name="Actual Earnings" />
              <Area type="monotone" dataKey="target" stroke="#94a3b8" fill="none" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Consultation Revenue Breakdown" subtitle="Distribution by service type" icon={<PieChartIcon className="w-4 h-4 text-gray-400" />}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={revenueBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {revenueBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(value) => [`₹${formatNumber(value)}`]}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* ===== Payout Details & Dept Revenue ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-500" />
            Bank & UPI Details
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold text-gray-500 uppercase">Bank Account</span>
              </div>
              <div className="space-y-1.5 mt-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Bank Name</span>
                  <span className="text-sm font-semibold text-gray-800">{payoutDetails.bankName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Account No.</span>
                  <span className="text-sm font-semibold text-gray-800">{payoutDetails.accountNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">IFSC Code</span>
                  <span className="text-sm font-semibold text-gray-800">{payoutDetails.ifsc}</span>
                </div>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold text-gray-500 uppercase">UPI Information</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-600">UPI ID</span>
                <span className="text-sm font-semibold text-gray-800">{payoutDetails.upiId}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-amber-500" />
            Tax, Incentives & Deductions
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between p-3 rounded-lg bg-red-50 border border-red-100">
              <div className="flex items-center gap-2">
                <ArrowDownRight className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-red-700">Tax Deducted (TDS)</span>
              </div>
              <span className="text-sm font-bold text-red-700">-₹{formatNumber(payoutDetails.taxDeduction)}</span>
            </div>
            <div className="flex justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-100">
              <div className="flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-medium text-emerald-700">Incentives & Bonuses</span>
              </div>
              <span className="text-sm font-bold text-emerald-700">+₹{formatNumber(payoutDetails.incentives)}</span>
            </div>
            <div className="flex justify-between p-3 rounded-lg bg-amber-50 border border-amber-100">
              <div className="flex items-center gap-2">
                <ArrowDownRight className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-amber-700">Refunds Issued</span>
              </div>
              <span className="text-sm font-bold text-amber-700">-₹{formatNumber(payoutDetails.refunds)}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-brand-500" />
            Department Revenue Statistics
          </h3>
          <div className="space-y-4">
            {departmentRevenue.map((dept) => {
              const maxRevenue = Math.max(...departmentRevenue.map(d => d.revenue));
              return (
                <div key={dept.department} className="group">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-semibold text-gray-600">{dept.department}</span>
                    <span className="text-sm font-bold text-gray-800">₹{formatNumber(dept.revenue)}</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-brand-500 transition-all duration-700 group-hover:opacity-90"
                      style={{ width: `${(dept.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* ===== Payout History Table ===== */}
      <Card>
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h3 className="font-bold text-gray-800">Payout History</h3>
            <p className="text-xs text-gray-400 mt-0.5">Recent transactions and their status</p>
          </div>
          <Badge variant="secondary">{filteredPayouts.length} transactions</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Consultations</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Payment Date</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Amount</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPayouts.length > 0 ? (
                filteredPayouts.map((payout) => (
                  <tr key={payout.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 text-sm font-bold text-gray-700">{payout.id}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{payout.consultationCount}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">{formatDate(payout.paymentDate)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                        {payout.paymentMethod === 'UPI' ? (
                          <span className="p-1 rounded bg-purple-50 text-purple-600"><ArrowUpRight className="w-3.5 h-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-blue-50 text-blue-600"><Building2 className="w-3.5 h-3.5" /></span>
                        )}
                        {payout.paymentMethod}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-gray-800 text-right">₹{formatNumber(payout.amount)}</td>
                    <td className="px-5 py-4 text-center">
                      <Badge size="sm" variant={statusColors[payout.status] || 'secondary'}>
                        {payout.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-gray-500">
                    No transactions found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
