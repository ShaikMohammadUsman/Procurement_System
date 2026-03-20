import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  ArrowUpRight,
  Plus,
  Filter,
  Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn, formatCurrency } from '@/lib/utils';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { label: 'Pending Approvals', value: '14', icon: Clock, color: 'text-amber-500', trend: '+2 this week' },
    { label: 'Approved (Mar)', value: '$124,500', icon: CheckCircle2, color: 'text-emerald-500', trend: '12% over target' },
    { label: 'Total Spend (Mar)', value: '$342,850', icon: TrendingUp, color: 'text-brand-accent', trend: '-5% vs last month' },
  ];

  const recentRequests = [
    { id: 'REQ-2409-001', title: 'MacBook Pro M3 Max', vendor: 'Apple', amount: 42850, status: 'IN REVIEW', date: 'Sep 24, 2024' },
    { id: 'REQ-2409-002', title: 'Oracle Cloud Subscription', vendor: 'Oracle', amount: 15600, status: 'APPROVED', date: 'Sep 23, 2024' },
    { id: 'REQ-2409-003', title: 'Ergonomic Desk Setup', vendor: 'Herman Miller', amount: 3200, status: 'DRAFT', date: 'Sep 22, 2024' },
  ];

  return (
    <div className="space-y-12">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light text-white tracking-tight">Executive Dashboard</h1>
          <p className="text-brand-text-secondary mt-2 text-sm uppercase tracking-widest font-medium">
            Procurement & Spend Management Overview
          </p>
        </div>
        <div className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-[0.3em]">
          DATA SYNC: LIVE · 2024.09.24
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass rounded-2xl p-8 border border-brand-border bg-gradient-to-br from-white/5 to-transparent flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className={cn("p-2 rounded-lg bg-current/10", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">
                {stat.trend}
              </span>
            </div>
            <div className="mt-8 space-y-1">
              <span className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-[0.2em]">
                {stat.label}
              </span>
              <p className="text-4xl font-light text-white tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Recent Requests Table */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary">
              Recent Procurement Requests
            </h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-brand-text-secondary/50" />
                <input 
                  type="text" 
                  placeholder="SEARCH REQUISITIONS..." 
                  className="bg-brand-sidebar border border-brand-border rounded-lg pl-9 pr-4 py-2 text-[10px] font-bold tracking-widest text-white focus:outline-none focus:border-brand-accent w-64 uppercase"
                />
              </div>
              <Filter className="w-4 h-4 text-brand-text-secondary cursor-pointer hover:text-brand-accent transition-colors" />
            </div>
          </div>

          <div className="glass rounded-2xl border border-brand-border overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-sidebar/50 border-b border-brand-border">
                  <th className="px-6 py-4 text-[9px] font-black text-brand-text-secondary uppercase tracking-widest">ID</th>
                  <th className="px-6 py-4 text-[9px] font-black text-brand-text-secondary uppercase tracking-widest">Request</th>
                  <th className="px-6 py-4 text-[9px] font-black text-brand-text-secondary uppercase tracking-widest">Vendor</th>
                  <th className="px-6 py-4 text-[9px] font-black text-brand-text-secondary uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-4 text-[9px] font-black text-brand-text-secondary uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {recentRequests.map((req) => (
                  <tr 
                    key={req.id} 
                    onClick={() => navigate(`/requests/${req.id}`)}
                    className="hover:bg-white/5 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-5 text-[10px] font-bold text-brand-text-secondary/60 uppercase">{req.id}</td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-medium text-white">{req.title}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs text-brand-text-secondary font-medium">{req.vendor}</span>
                    </td>
                    <td className="px-6 py-5 font-light text-white">
                      {formatCurrency(req.amount)}
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "text-[9px] font-black px-2 py-0.5 rounded tracking-widest border uppercase",
                        req.status === 'APPROVED' ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" :
                        req.status === 'IN REVIEW' ? "border-brand-accent/30 bg-brand-accent/10 text-brand-accent" :
                        "border-brand-text-secondary/30 bg-brand-text-secondary/10 text-brand-text-secondary"
                      )}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-4 h-4 text-brand-accent ml-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Spend by Department (Sidebar in Dashboard) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary">
            Spend Distribution
          </h3>
          <div className="glass rounded-2xl p-8 border border-brand-border bg-brand-card/30 space-y-8">
            {[
              { label: 'Infrastructure', amount: 154000, color: 'bg-brand-accent' },
              { label: 'Cloud Services', amount: 82500, color: 'bg-emerald-500' },
              { label: 'Executive Ops', amount: 106350, color: 'bg-amber-500' },
            ].map((dept, i) => (
              <div key={i} className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">{dept.label}</span>
                  <span className="text-xs font-light text-brand-text-secondary">{formatCurrency(dept.amount)}</span>
                </div>
                <div className="h-1.5 w-full bg-brand-border rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", dept.color)}
                    style={{ width: `${(dept.amount / 342850) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            
            <button className="w-full mt-4 py-3 border border-dashed border-brand-border rounded-xl text-[10px] font-bold text-brand-text-secondary uppercase tracking-widest hover:border-brand-accent hover:text-white transition-all">
              View All Departments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
