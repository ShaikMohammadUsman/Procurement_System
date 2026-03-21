import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  Printer, 
  Share2,
  Package,
  Truck,
  CreditCard,
  ArrowLeft
} from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import { poService } from '@/services/api';

const PODetail: React.FC = () => {
  const { id } = useParams();
  const [po, setPo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const fetchPO = async () => {
        try {
          const res = await poService.getById(id);
          setPo(res.data);
        } catch (error) {
          console.error("Failed to fetch PO details", error);
        } finally {
          setLoading(false);
        }
      };
      fetchPO();
    }
  }, [id]);

  if (loading) return <div className="text-white text-center py-20 font-bold tracking-widest uppercase">Loading Document...</div>;
  if (!po) return <div className="text-white text-center py-20 font-bold tracking-widest uppercase text-brand-accent">Purchase Order Not Found</div>;

  return (
    <div className="space-y-10">
      {/* Breadcrumb & Actions */}
      <div className="flex items-center justify-between">
        <Link to="/purchase-orders" className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-brand-text-secondary uppercase hover:text-brand-accent transition-colors">
          <ArrowLeft className="w-3 h-3" />
          Back to Orders
        </Link>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => {
              alert('Compiling Purchase Order PDF...');
              window.print();
            }}
            className="glass px-4 py-2 rounded-lg border border-brand-border flex items-center gap-2 text-[10px] font-bold tracking-widest text-brand-text-secondary hover:text-white transition-colors"
          >
            <Download className="w-4 h-4" /> DOWNLOAD PDF
          </button>
          <button 
            onClick={() => window.print()}
            className="glass px-4 py-2 rounded-lg border border-brand-border flex items-center gap-2 text-[10px] font-bold tracking-widest text-brand-text-secondary hover:text-white transition-colors"
          >
            <Printer className="w-4 h-4" /> PRINT
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-end justify-between border-b border-brand-border pb-10">
        <div className="space-y-4">
          <h1 className="text-6xl font-light tracking-tighter text-white">
            Purchase Order
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold tracking-[0.2em] text-brand-text-secondary">
              SYSTEM REFERENCE: {po.poNumber}
            </span>
            <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[10px] font-black px-3 py-1 rounded tracking-widest uppercase">
              {po.status || 'ISSUED'}
            </span>
          </div>
        </div>
        <div className="text-right space-y-2">
          <p className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-widest">Grand Total</p>
          <p className="text-5xl font-light text-brand-accent">{formatCurrency(po.amount)}</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="col-span-8 space-y-12">
          {/* Vendor & Shipping */}
          <div className="grid grid-cols-2 gap-10">
            <div className="glass rounded-2xl p-8 border border-brand-border bg-brand-card/20 space-y-6">
              <div className="flex items-center gap-2 border-b border-brand-border pb-4">
                <Package className="w-4 h-4 text-brand-accent" />
                <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-text-secondary">Vendor Information</h3>
              </div>
              <div className="space-y-4">
                <p className="text-xl font-light text-white">{po.vendor?.name || 'Unknown Vendor'}</p>
                <p className="text-xs text-brand-text-secondary leading-relaxed">{po.vendor?.email || 'N/A'}</p>
                <p className="text-[10px] font-bold text-brand-accent tracking-widest">{po.vendor?.contact || 'N/A'}</p>
              </div>
            </div>

            <div className="glass rounded-2xl p-8 border border-brand-border bg-brand-card/20 space-y-6">
              <div className="flex items-center gap-2 border-b border-brand-border pb-4">
                <Truck className="w-4 h-4 text-brand-accent" />
                <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-text-secondary">Shipping Target</h3>
              </div>
              <div className="space-y-4">
                <p className="text-xl font-light text-white">Global Headquarters</p>
                <p className="text-xs text-brand-text-secondary leading-relaxed">Infrastructure Hub A, Floor 12<br />Tech Plaza, SF 94103</p>
                <p className="text-[10px] font-bold text-brand-accent tracking-widest">ISSUED: {new Date(po.createdAt || po.date).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="glass rounded-2xl border border-brand-border overflow-hidden bg-brand-card/10">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-brand-border">
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-brand-text-secondary">Description</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-brand-text-secondary text-right">Qty</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-brand-text-secondary text-right">Unit Price</th>
                  <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-brand-text-secondary text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6">
                      <p className="text-sm font-light text-white">{po.request?.title || 'Requisition Item'}</p>
                    </td>
                    <td className="px-8 py-6 text-right text-sm font-medium text-brand-text-secondary">
                      1
                    </td>
                    <td className="px-8 py-6 text-right text-sm font-light text-brand-text-secondary">
                      {formatCurrency(po.amount)}
                    </td>
                    <td className="px-8 py-6 text-right text-sm font-bold text-white">
                      {formatCurrency(po.amount)}
                    </td>
                  </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="col-span-4 space-y-8">
          <div className="glass rounded-2xl p-10 border border-brand-border bg-brand-card/30 space-y-10">
            <h3 className="text-[10px] font-bold tracking-widest uppercase text-brand-text-secondary border-b border-brand-border pb-4">
              Financial Summary
            </h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center text-xs">
                <span className="text-brand-text-secondary">Subtotal</span>
                <span className="text-white font-light">{formatCurrency(po.amount)}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-brand-text-secondary">Estimated Tax</span>
                <span className="text-white font-light">{formatCurrency(0)}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-brand-text-secondary">Shipping</span>
                <span className="text-white font-light">{formatCurrency(0)}</span>
              </div>
              <div className="pt-6 border-t border-brand-border flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase text-brand-accent tracking-widest">Total Amount</span>
                <span className="text-2xl font-light text-brand-accent">{formatCurrency(po.amount)}</span>
              </div>
            </div>

            <div className="space-y-4 pt-10">
              <div className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-brand-text-secondary" />
                <div>
                  <p className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Payment Terms</p>
                  <p className="text-xs text-white">{po.vendor?.paymentTerms || 'Net 30'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-brand-text-secondary" />
                <div>
                  <p className="text-[9px] font-bold text-brand-text-secondary/50 uppercase tracking-widest">Related Request</p>
                  <Link to={`/requests/${po.requestId}`} className="text-xs text-brand-accent underline underline-offset-4">{po.requestId}</Link>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => alert('Purchase Order securely dispatched to Vendor.')}
            className="w-full bg-brand-accent text-black font-black py-5 rounded-xl text-xs tracking-[0.2em] shadow-[0_10px_30px_rgba(251,176,59,0.3)] hover:scale-[1.02] transition-transform active:scale-95 uppercase"
          >
            Dispatch To Vendor
          </button>
        </div>
      </div>
    </div>
  );
};

export default PODetail;
