import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Briefcase,
  ChevronRight,
  ArrowUpRight,
  X,
  ShieldCheck,
  Building,
  CreditCard,
  History,
  TrendingUp,
  Globe,
  Phone
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const VendorList: React.FC = () => {
  const [selectedVendor, setSelectedVendor] = useState<any>(null);

  const vendors = [
    { 
      id: 'V-001', 
      name: 'Apple Enterprise Solutions', 
      contact: 'Tim Cook (Sales)', 
      email: 'enterprise@apple.com', 
      phone: '+1 (800) 275-2273',
      category: 'Hardware', 
      status: 'ACTIVE', 
      terms: 'Net 30',
      annSpend: 142000,
      contracts: 12,
      location: 'Cupertino, CA',
      history: 'Active since 2019'
    },
    { 
      id: 'V-002', 
      name: 'Oracle Systems Corp', 
      contact: 'Larry Ellison', 
      email: 'cloud@oracle.com', 
      phone: '+1 (800) 633-0615',
      category: 'Software', 
      status: 'ACTIVE', 
      terms: 'Net 45',
      annSpend: 825600,
      contracts: 8,
      location: 'Austin, TX',
      history: 'Active since 2021'
    },
    { 
      id: 'V-003', 
      name: 'Amazon Web Services', 
      contact: 'Andy Jassy', 
      email: 'billing@amazon.com', 
      phone: '+1 (206) 266-1000',
      category: 'Cloud Infrastructure', 
      status: 'ACTIVE', 
      terms: 'Net 15',
      annSpend: 2450000,
      contracts: 45,
      location: 'Seattle, WA',
      history: 'Active since 2018'
    },
    { 
      id: 'V-004', 
      name: 'Herman Miller', 
      contact: 'Jane Smith', 
      email: 'sales@hm.com', 
      phone: '+1 (616) 654-3000',
      category: 'Furniture', 
      status: 'INACTIVE', 
      terms: 'Net 30',
      annSpend: 32000,
      contracts: 2,
      location: 'Zeeland, MI',
      history: 'On Hold (Relocation)'
    },
    { 
      id: 'V-005', 
      name: 'Global Sourcing Inc', 
      contact: 'Marcus Thorne', 
      email: 'procurement@global.com', 
      phone: '+44 20 7946 0000',
      category: 'Logistics', 
      status: 'ACTIVE', 
      terms: 'Net 60',
      annSpend: 154000,
      contracts: 15,
      location: 'London, UK',
      history: 'Active since 2020'
    },
  ];

  return (
    <div className="space-y-12 pb-20 font-sans">
      <div className="flex items-center justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-brand-text-secondary uppercase">
             <span>Supply Chain</span>
             <ChevronRight className="w-3 h-3 text-brand-text-secondary/50" />
             <span className="text-brand-accent">Vendor Ledger</span>
          </div>
          <h1 className="text-5xl font-light text-white tracking-tight">Approved Vendors</h1>
          <p className="text-brand-text-secondary text-sm font-medium uppercase tracking-widest">
             Management of verified supplier identities and payment frameworks
          </p>
        </div>

        <button className="bg-brand-accent text-black px-8 py-4 rounded-xl text-[11px] font-black uppercase tracking-[0.3em] hover:bg-brand-accent/90 transition-all shadow-[0_0_25px_rgba(251,176,59,0.2)] flex items-center gap-4 group">
          Register New Vendor
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
        </button>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="relative group max-w-md w-full">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text-secondary/40 group-focus-within:text-brand-accent transition-colors" />
            <input 
              type="text" 
              placeholder="SEARCH VENDOR IDENTITY..." 
              className="w-full bg-brand-sidebar border border-brand-border rounded-2xl pl-16 pr-6 py-4 text-[10px] font-bold tracking-widest text-white focus:outline-none focus:border-brand-accent transition-all uppercase placeholder-brand-text-secondary/20"
            />
          </div>
          
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-brand-card/30 border border-brand-border text-brand-text-secondary hover:text-white transition-all text-[10px] font-black uppercase tracking-widest">
               <Filter className="w-4 h-4" />
               Category
             </button>
             <button className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-brand-card/30 border border-brand-border text-brand-text-secondary hover:text-white transition-all text-[10px] font-black uppercase tracking-widest">
               <Briefcase className="w-4 h-4" />
               Terms
             </button>
          </div>
        </div>

        <div className="glass rounded-3xl border border-brand-border/50 overflow-hidden bg-brand-card/10 shadow-2xl backdrop-blur-3xl">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-sidebar/80 border-b border-brand-border backdrop-blur-3xl">
                <th className="px-10 py-6 text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.3em]">Identity</th>
                <th className="px-10 py-6 text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.3em]">Domain</th>
                <th className="px-10 py-6 text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.3em]">Liaison</th>
                <th className="px-10 py-6 text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.3em]">Protocols</th>
                <th className="px-10 py-6 text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.3em]">Status</th>
                <th className="px-10 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/30">
              {vendors.map((vendor) => (
                <tr 
                  key={vendor.id} 
                  onClick={() => setSelectedVendor(vendor)}
                  className="hover:bg-white/3 transition-all group cursor-pointer"
                >
                  <td className="px-10 py-8">
                    <div className="space-y-1">
                      <p className="text-[10px] text-brand-accent/50 font-black tracking-widest uppercase">{vendor.id}</p>
                      <p className="text-base font-medium text-white tracking-wide group-hover:text-brand-accent transition-colors">{vendor.name}</p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                     <span className="text-[10px] font-bold text-brand-text-secondary/70 uppercase tracking-widest bg-white/3 px-3 py-1 rounded-full border border-brand-border">
                       {vendor.category}
                     </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-1.5">
                      <p className="text-sm font-light text-white">{vendor.contact}</p>
                      <p className="text-[10px] font-medium text-brand-text-secondary/50 uppercase flex items-center gap-2 tracking-widest">
                        <Mail className="w-3 h-3" />
                        {vendor.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-[0.2em] px-3 py-1 rounded bg-brand-border/30 border border-brand-border/50">
                      {vendor.terms}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <span className={cn(
                      "text-[9px] font-black px-3 py-1.5 rounded-full tracking-[0.2em] border uppercase flex items-center gap-2 w-fit",
                      vendor.status === 'ACTIVE' 
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400" 
                        : "border-brand-text-secondary/20 bg-brand-text-secondary/5 text-brand-text-secondary/40"
                    )}>
                      {vendor.status === 'ACTIVE' && <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />}
                      {vendor.status}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right group-hover:pr-14 transition-all duration-300">
                     <ArrowUpRight className="w-5 h-5 text-brand-accent opacity-0 group-hover:opacity-100 transition-all group-hover:scale-125" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-10">
          <p className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-[0.3em] opacity-40">
            RECORD COUNT: {vendors.length} ACTIVE IDENTITIES
          </p>
          <div className="flex gap-4">
             <button className="px-4 py-2 text-[10px] font-bold text-brand-text-secondary uppercase tracking-widest border border-brand-border rounded hover:text-white transition-colors">Prev</button>
             <button className="px-4 py-2 text-[10px] font-bold text-brand-accent uppercase tracking-widest border border-brand-accent rounded bg-brand-accent/5">1</button>
             <button className="px-4 py-2 text-[10px] font-bold text-brand-text-secondary uppercase tracking-widest border border-brand-border rounded hover:text-white transition-colors">Next</button>
          </div>
        </div>
      </div>

      {/* VENDOR PROFILE MODAL */}
      {selectedVendor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-10 bg-black/70 backdrop-blur-2xl animate-in fade-in duration-300">
           <div className="w-full max-w-5xl glass rounded-[40px] border border-brand-border/50 bg-[#0B0E14] overflow-hidden shadow-[0_0_120px_rgba(251,176,59,0.15)] flex h-[80vh]">
              
              {/* Sidebar Info */}
              <div className="w-1/3 border-r border-brand-border/50 p-12 bg-white/2 flex flex-col justify-between">
                 <div>
                    <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center mb-8">
                       <Building className="w-8 h-8 text-brand-accent" />
                    </div>
                    <p className="text-[10px] font-black text-brand-accent uppercase tracking-[0.4em] mb-3">Master Vendor File</p>
                    <h2 className="text-3xl font-light text-white tracking-tight leading-tight mb-8">
                      {selectedVendor.name}
                    </h2>
                    
                    <div className="space-y-6">
                       <div className="flex items-center gap-4">
                          <Globe className="w-4 h-4 text-brand-text-secondary/40" />
                          <p className="text-xs text-brand-text-secondary font-medium tracking-wide">{selectedVendor.location}</p>
                       </div>
                       <div className="flex items-center gap-4">
                          <Mail className="w-4 h-4 text-brand-text-secondary/40" />
                          <p className="text-xs text-brand-text-secondary font-medium tracking-wide">{selectedVendor.email}</p>
                       </div>
                       <div className="flex items-center gap-4">
                          <Phone className="w-4 h-4 text-brand-text-secondary/40" />
                          <p className="text-xs text-brand-text-secondary font-medium tracking-wide">{selectedVendor.phone}</p>
                       </div>
                    </div>
                 </div>

                 <div className="pt-8 border-t border-brand-border/50">
                    <div className="flex items-center gap-3 text-emerald-500 mb-2">
                       <ShieldCheck className="w-4 h-4" />
                       <span className="text-[10px] font-black uppercase tracking-widest">Compliance Level: High</span>
                    </div>
                    <p className="text-[9px] text-brand-text-secondary font-bold uppercase tracking-widest">{selectedVendor.history}</p>
                 </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-16 flex flex-col relative overflow-auto">
                 <button onClick={() => setSelectedVendor(null)} className="absolute top-10 right-10 p-4 hover:bg-white/5 rounded-full transition-all group">
                   <X className="w-6 h-6 text-brand-text-secondary group-hover:text-white" />
                 </button>

                 <div className="grid grid-cols-2 gap-10 mb-16">
                    <div className="glass p-8 rounded-3xl border border-brand-border/50 bg-brand-accent/3">
                       <div className="flex items-baseline justify-between mb-4">
                          <p className="text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.2em]">Annual Commitment</p>
                          <TrendingUp className="w-4 h-4 text-brand-accent" />
                       </div>
                       <p className="text-4xl font-light text-white tracking-tighter">
                         {formatCurrency(selectedVendor.annSpend)}
                       </p>
                    </div>
                    <div className="glass p-8 rounded-3xl border border-brand-border/50 bg-white/2">
                       <div className="flex items-baseline justify-between mb-4">
                          <p className="text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.2em]">Active Contracts</p>
                          <Briefcase className="w-4 h-4 text-brand-text-secondary/40" />
                       </div>
                       <p className="text-4xl font-light text-white tracking-tighter">
                         {selectedVendor.contracts}
                       </p>
                    </div>
                 </div>

                 <div className="space-y-8">
                    <h3 className="text-[10px] font-black text-brand-text-secondary uppercase tracking-[0.2em] border-b border-brand-border pb-4">Financial Protocol</h3>
                    <div className="grid grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <p className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Payment Terms</p>
                          <div className="flex items-center gap-3 text-white">
                             <CreditCard className="w-4 h-4 text-brand-accent" />
                             <span className="text-sm font-medium uppercase tracking-widest">{selectedVendor.terms}</span>
                          </div>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Account Status</p>
                          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">Verfied Partner</p>
                       </div>
                    </div>
                 </div>

                 <div className="mt-auto pt-16 flex gap-4">
                    <button className="flex-1 py-5 rounded-2xl bg-brand-accent text-black text-[11px] font-black uppercase tracking-[0.3em] hover:scale-105 transition-all shadow-2xl">
                       Open Vendor Portal
                    </button>
                    <button className="flex-1 py-5 rounded-2xl border border-brand-border text-white text-[11px] font-black uppercase tracking-[0.3em] hover:bg-white/5 transition-all">
                       Review History
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default VendorList;
