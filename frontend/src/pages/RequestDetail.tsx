import React from 'react';
import { useParams } from 'react-router-dom';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Send,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

const RequestDetail: React.FC = () => {
  const { id } = useParams();

  // Mock data based on screenshot
  const request = {
    id: id || 'REQ-2409-001',
    title: 'MacBook Pro M3 Max',
    status: 'IN REVIEW',
    totalValue: 42850.00,
    specs: {
      vendor: 'Apple Enterprise Solutions',
      requester: 'Julian Vane (CTO)',
      costCenter: 'Executive Tech Ops (7022)',
      estimatedArrival: 'Oct 14, 2024',
      justification: 'High-compute hardware for global real-time ledger verification projects. Essential for the Q4 infrastructure audit roadmap. Includes 12 units with custom memory configurations.'
    },
    decisionThread: [
      {
        id: 1,
        user: 'Marcus Thorne',
        avatar: 'MT',
        time: '2H AGO',
        message: 'Has the procurement team verified the volume discount for these 12 units? The price looks like standard retail.',
        isAI: false
      },
      {
        id: 2,
        user: 'SOVEREIGN INSIGHT',
        avatar: 'AI',
        time: '1H AGO',
        message: 'Verified. The $42,850.00 includes a 12% enterprise volume discount applied at the subtotal level. Contract reference: #APL-2024-V4.',
        isAI: true
      }
    ],
    approvalTrace: [
      { id: 1, title: 'SUBMISSION', details: 'Julian Vane · Sep 24, 09:12 AM', status: 'completed' },
      { id: 2, title: 'BUDGET ALLOCATION', details: 'Automated Audit · Sep 24, 09:15 AM', status: 'completed' },
      { id: 3, title: 'EXECUTIVE REVIEW', details: 'Pending: Sarah Jenkins (CFO)', status: 'pending' },
      { id: 4, title: 'PO GENERATION', details: 'Awaiting Approval', status: 'locked' }
    ],
    predictiveInsights: {
      budgetImpact: 'Moderate',
      budgetImpactPercent: '4.2% of Q4 CAPEX',
      vendorReliability: 'Exceptional',
      vendorReliabilityPercent: '99.2% ON-TIME'
    }
  };

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-brand-text-secondary uppercase">
            <span>Requests</span>
            <ArrowRight className="w-3 h-3" />
            <span className="text-brand-accent">Details</span>
          </div>
          <h1 className="text-7xl font-light tracking-tight text-white mb-2">
            {request.title}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold tracking-widest text-brand-text-secondary">
              REQUEST #{request.id}
            </span>
            <span className="bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-[9px] font-black px-2 py-0.5 rounded tracking-widest flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              {request.status}
            </span>
          </div>
        </div>

        <div className="text-right">
          <span className="block text-[10px] font-bold tracking-[0.2em] text-brand-text-secondary uppercase mb-2">
            Total Acquisition Value
          </span>
          <span className="text-6xl font-light tracking-tighter text-brand-accent drop-shadow-[0_0_15px_rgba(251,176,59,0.2)]">
            {formatCurrency(request.totalValue)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-12">
        {/* Left Column */}
        <div className="col-span-8 space-y-12">
          {/* Requisition Specifications */}
          <div className="glass rounded-2xl p-10 border border-brand-border ring-1 ring-white/5 bg-brand-card/30">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary mb-10 border-b border-brand-border pb-4">
              Requisition Specifications
            </h3>
            
            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Vendor</span>
                <p className="text-lg font-light text-white">{request.specs.vendor}</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Requester</span>
                <p className="text-lg font-light text-white">{request.specs.requester}</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Cost Center</span>
                <p className="text-lg font-light text-white">{request.specs.costCenter}</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Estimated Arrival</span>
                <p className="text-lg font-light text-white">{request.specs.estimatedArrival}</p>
              </div>
              <div className="col-span-2 space-y-1.5 mt-4">
                <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Justification</span>
                <p className="text-base font-light text-brand-text-secondary leading-relaxed max-w-2xl">
                  {request.specs.justification}
                </p>
              </div>
            </div>
          </div>

          {/* Decision Thread */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-brand-border pb-4">
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary">
                Decision Thread
              </h3>
              <span className="text-[9px] font-bold text-brand-text-secondary uppercase tracking-widest">3 Messages</span>
            </div>

            <div className="space-y-6">
              {request.decisionThread.map((msg) => (
                <div key={msg.id} className={cn(
                  "flex gap-4",
                  msg.isAI ? "justify-end" : "justify-start"
                )}>
                  {!msg.isAI && (
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-[10px] font-bold text-emerald-400">
                      {msg.avatar}
                    </div>
                  )}
                  <div className={cn(
                    "glass rounded-xl p-5 max-w-xl space-y-4",
                    msg.isAI ? "bg-brand-accent/5 border-brand-accent/20" : "bg-white/5 border-brand-border"
                  )}>
                    <p className={cn(
                      "text-sm font-light leading-relaxed",
                      msg.isAI ? "text-brand-accent/90" : "text-brand-text-secondary"
                    )}>
                      {msg.message}
                    </p>
                    <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-brand-text-secondary/50">
                      <span>{msg.user} • {msg.time}</span>
                      {msg.isAI && (
                        <div className="w-6 h-6 rounded bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                          AI
                        </div>
                      )}
                    </div>
                  </div>
                  {msg.isAI && (
                    <div className="w-8 h-8 rounded-full bg-brand-accent/20 border border-brand-accent/50 flex items-center justify-center text-[10px] font-bold text-brand-accent">
                      {msg.avatar}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="relative mt-10">
              <input 
                type="text" 
                placeholder="WRITE A RESPONSE..." 
                className="w-full bg-transparent border-b border-brand-border py-4 pr-12 text-sm font-light tracking-widest text-white placeholder-brand-text-secondary/30 focus:outline-none focus:border-brand-accent transition-colors"
              />
              <Send className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-accent cursor-pointer hover:scale-110 transition-transform" />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-4 space-y-12">
          {/* Approval Trace */}
          <div className="glass rounded-2xl p-10 border border-brand-border bg-brand-card/30">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary mb-10">
              Approval Trace
            </h3>

            <div className="space-y-10">
              {request.approvalTrace.map((step) => (
                <div key={step.id} className="relative flex gap-6">
                  {step.id !== request.approvalTrace.length && (
                    <div className="absolute left-[9px] top-6 w-px h-10 bg-brand-border" />
                  )}
                  <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center z-10",
                    step.status === 'completed' ? "bg-brand-accent text-black shadow-[0_0_10px_rgba(251,176,59,0.5)]" :
                    step.status === 'pending' ? "border-2 border-brand-accent bg-transparent text-brand-accent shadow-[0_0_8px_rgba(251,176,59,0.3)]" :
                    "border border-brand-border bg-brand-card"
                  )}>
                    {step.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {step.status === 'pending' && <Circle className="w-2 h-2 fill-brand-accent" />}
                  </div>
                  <div className="space-y-1">
                    <h4 className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      step.status === 'locked' ? "text-brand-text-secondary/30" : "text-white"
                    )}>
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-brand-text-secondary/60 font-medium">
                      {step.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Predictive Insights */}
          <div className="glass rounded-2xl p-10 border border-brand-border bg-gradient-to-br from-brand-accent/5 to-transparent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 blur-[60px]" />
            <div className="flex items-center gap-2 mb-10">
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-text-secondary">
                Predictive Insights
              </h3>
            </div>

            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Budget Impact</span>
                  <span className="text-[9px] font-bold text-brand-accent uppercase tracking-widest">{request.predictiveInsights.budgetImpactPercent}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-light text-white">{request.predictiveInsights.budgetImpact}</span>
                  <div className="flex-1 h-1 bg-brand-border rounded-full flex gap-1">
                    <div className="flex-1 bg-brand-accent/20 rounded-full" />
                    <div className="flex-1 bg-brand-accent rounded-full" />
                    <div className="flex-1 bg-brand-border rounded-full" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Vendor Reliability</span>
                  <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">{request.predictiveInsights.vendorReliabilityPercent}</span>
                </div>
                <div className="space-y-4">
                  <span className="text-xl font-light text-white tracking-tight">{request.predictiveInsights.vendorReliability}</span>
                  <div className="grid grid-cols-6 gap-1.5 h-6">
                    {[0.6, 0.7, 0.8, 0.85, 0.9, 1.0].map((opacity, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "rounded-sm transition-all duration-500",
                          i === 5 ? "bg-brand-accent shadow-[0_0_10px_rgba(251,176,59,0.3)]" : "bg-brand-border"
                        )}
                        style={{ opacity: i === 5 ? 1 : 0.3 }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[11px] font-light italic text-brand-text-secondary/70 leading-relaxed border-t border-brand-border/50 pt-8">
                "Risk profile is minimal. Vendor performance suggests potential for further 2.5% discount on bulk renewal."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;
