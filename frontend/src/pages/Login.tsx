import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  Shield, 
  ArrowRight, 
  Smartphone, 
  Building, 
  Sparkles,
  ShieldCheck,
  User,
  Eye,
  EyeOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@sovereign.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await authService.login({ email, password });
      login(response.data.token, response.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#06080A] flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-accent/3 rounded-full blur-[180px] delay-700" />
      
      <div className="w-full max-w-lg z-10 space-y-12">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-brand-accent rounded-3xl mx-auto flex items-center justify-center text-4xl font-black text-black shadow-[0_0_40px_rgba(251,176,59,0.3)]">
            SL
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-light text-white tracking-[0.2em] uppercase">Sovereign Ledger</h1>
            <p className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-[0.5em] opacity-60">
              Procurement & Asset Intelligence
            </p>
          </div>
        </div>

        <div className="glass rounded-3xl p-10 lg:p-14 border border-brand-border/50 bg-brand-card/20 shadow-2xl relative text-white">
          <div className="absolute top-6 right-10 flex items-center gap-2 text-[9px] font-bold text-brand-text-secondary uppercase tracking-widest opacity-50">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            AES-256 SECURED
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[9px] font-black text-brand-text-secondary uppercase tracking-[0.2em] ml-2">
                  Authorization Identity
                </label>
                <div className="relative group">
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text-secondary/40 group-focus-within:text-brand-accent transition-colors" />
                  <input 
                    type="email" 
                    placeholder="EMAIL ADDRESS" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/3 border border-brand-border rounded-2xl pl-16 pr-6 py-5 text-sm font-light text-white placeholder-brand-text-secondary/20 focus:outline-none focus:border-brand-accent transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between ml-2">
                  <label className="text-[9px] font-black text-brand-text-secondary uppercase tracking-[0.2em]">
                    Access Credential
                  </label>
                  <button type="button" className="text-[9px] font-bold text-brand-accent uppercase tracking-widest hover:underline opacity-70">
                    Forgot Key?
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text-secondary/40 group-focus-within:text-brand-accent transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="PASSPHRASE" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/3 border border-brand-border rounded-2xl pl-16 pr-16 py-5 text-sm font-light text-white placeholder-brand-text-secondary/20 focus:outline-none focus:border-brand-accent transition-all"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-text-secondary/40 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-rose-500 text-[10px] font-bold uppercase tracking-widest text-center">{error}</p>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl text-[11px] font-black text-black bg-brand-accent uppercase tracking-[0.4em] hover:bg-brand-accent/90 transition-all shadow-[0_0_30px_rgba(251,176,59,0.15)] flex items-center justify-center gap-4 group disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify & Authorize'}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> }
            </button>
          </form>
        </div>

        <div className="text-center space-y-4">
          <p className="text-[10px] text-brand-text-secondary/50 font-medium uppercase tracking-[0.2em]">
            Access restricted to authorized personnel.
          </p>
          <div className="flex items-center justify-center gap-6">
             <span className="text-[9px] font-bold text-brand-text-secondary/30 uppercase tracking-[0.3em] cursor-pointer hover:text-brand-text-secondary transition-colors">GDPR COMPLIANCE</span>
             <div className="w-1 h-1 bg-brand-border rounded-full" />
             <span className="text-[9px] font-bold text-brand-text-secondary/30 uppercase tracking-[0.3em] cursor-pointer hover:text-brand-text-secondary transition-colors">SECURITY AUDIT</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 text-[9px] font-bold text-brand-text-secondary/20 uppercase tracking-[0.5em]">
        © 2024 SOVEREIGN LEDGER INC. v4.2.0
      </div>
    </div>
  );
};

export default Login;
