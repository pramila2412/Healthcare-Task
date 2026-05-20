import { useState } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ChartWrapper } from '../components/ui/ChartWrapper';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  DollarSign, TrendingUp, Clock, CheckCircle2, AlertCircle, Gift,
  Download, FileText, RefreshCw, Filter, Search, CreditCard, Building2, ArrowUpRight,
} from 'lucide-react';
import {
  earningsSummary, dailyEarnings, weeklyRevenue, monthlyPayouts,
  revenueBreakdown, payoutHistory, payoutDetails, departmentRevenue,
} from '../data/earningsData';
import { formatNumber, formatDate } from '../utils/helpers';
import './EarningsPage.scss';

const statusColors = {
  Paid: 'primary',
  Pending: 'warning',
  Processing: 'info',
  Failed: 'danger',
};

export function EarningsPage() {
  const [dateRange, setDateRange] = useState('this-month');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const summaryCards = [
    { title: 'Total Revenue', value: `₹${formatNumber(earningsSummary.totalRevenue)}`, icon: DollarSign, color: 'bg-blue-500', trend: '+14.2%' },
    { title: 'Consultation Earnings', value: `₹${formatNumber(earningsSummary.consultationEarnings)}`, icon: TrendingUp, color: 'bg-emerald-500', trend: '+11.8%' },
    { title: 'Pending Payments', value: `₹${formatNumber(earningsSummary.pendingPayments)}`, icon: Clock, color: 'bg-amber-500', trend: '3 pending' },
    { title: 'Completed Payouts', value: `₹${formatNumber(earningsSummary.completedPayouts)}`, icon: CheckCircle2, color: 'bg-brand-500', trend: '+9.5%' },
    { title: 'Refunds', value: `₹${formatNumber(earningsSummary.refundAmounts)}`, icon: AlertCircle, color: 'bg-red-500', trend: '-1.2%' },
    { title: 'Monthly Bonus', value: `₹${formatNumber(earningsSummary.monthlyBonus)}`, icon: Gift, color: 'bg-purple-500', trend: '+5K' },
  ];

  const filteredPayouts = payoutHistory.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesSearch = searchQuery === '' || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <Breadcrumb />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Earnings & Payouts</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your revenue, consultation earnings, and payout history
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white text-sm font-semibold rounded-lg hover:bg-orange-600 transition-colors cursor-pointer">
            <Download className="w-4 h-4" />
            Download Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
            <CreditCard className="w-4 h-4" />
            Request Payout
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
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
              <span className="text-xs font-bold text-emerald-500">{card.trend}</span>
            </div>
            <p className="text-xl font-bold text-gray-800">{card.value}</p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">{card.title}</p>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Daily Earnings Overview" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyEarnings}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(value) => [`₹${formatNumber(value)}`, 'Earnings']}
              />
              <Line type="monotone" dataKey="earnings" stroke="#f97316" strokeWidth={2.5} dot={{ r: 4, fill: '#f97316' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartWrapper>

        <ChartWrapper title="Weekly Revenue vs Payouts" icon={TrendingUp}>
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

      {/* Revenue Breakdown + Department Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartWrapper title="Revenue Breakdown by Type">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={revenueBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={3}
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

        <ChartWrapper title="Monthly Revenue Trend" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyPayouts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: '1px solid #e5e7eb', fontSize: 12 }}
                formatter={(value) => [`₹${formatNumber(value)}`]}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#f97316" name="Revenue" radius={[4, 4, 0, 0]} />
              <Bar dataKey="payout" fill="#3b82f6" name="Payout" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </div>

      {/* Payout History Table */}
      <Card>
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h3 className="font-bold text-gray-800">Payout History</h3>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 focus:outline-none focus:border-brand-500"
            >
              <option value="this-month">This Month</option>
              <option value="last-month">Last Month</option>
              <option value="this-quarter">This Quarter</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-gray-50 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Failed">Failed</option>
            </select>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search TXN ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-brand-500 w-40"
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Consultations</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Payment Date</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPayouts.map((payout) => (
                <tr key={payout.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 text-sm font-bold text-gray-700">{payout.id}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{payout.consultationCount}</td>
                  <td className="px-5 py-4 text-sm text-gray-500">{formatDate(payout.paymentDate)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      {payout.paymentMethod === 'UPI' ? (
                        <ArrowUpRight className="w-3.5 h-3.5 text-purple-500" />
                      ) : (
                        <Building2 className="w-3.5 h-3.5 text-blue-500" />
                      )}
                      {payout.paymentMethod}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-gray-800">₹{formatNumber(payout.amount)}</td>
                  <td className="px-5 py-4">
                    <Badge size="sm" variant={statusColors[payout.status] || 'secondary'}>
                      {payout.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payout Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-500" />
            Bank Account
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Bank</span>
              <span className="text-sm font-semibold text-gray-800">{payoutDetails.bankName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Account</span>
              <span className="text-sm font-semibold text-gray-800">{payoutDetails.accountNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">IFSC</span>
              <span className="text-sm font-semibold text-gray-800">{payoutDetails.ifsc}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">UPI ID</span>
              <span className="text-sm font-semibold text-gray-800">{payoutDetails.upiId}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-500" />
            Tax & Deductions
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Tax Deducted (TDS)</span>
              <span className="text-sm font-bold text-red-500">₹{formatNumber(payoutDetails.taxDeduction)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Incentives & Bonuses</span>
              <span className="text-sm font-bold text-emerald-500">₹{formatNumber(payoutDetails.incentives)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Refunds Issued</span>
              <span className="text-sm font-bold text-amber-500">₹{formatNumber(payoutDetails.refunds)}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            Revenue by Department
          </h3>
          <div className="space-y-3">
            {departmentRevenue.map((dept) => {
              const maxRevenue = Math.max(...departmentRevenue.map(d => d.revenue));
              return (
                <div key={dept.department}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-600">{dept.department}</span>
                    <span className="text-xs font-bold text-gray-800">₹{formatNumber(dept.revenue)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"
                      style={{ width: `${(dept.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
