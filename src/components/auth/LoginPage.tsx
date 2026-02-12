import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { User } from '../../App';
import { toast } from 'sonner@2.0.3';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock login logic
    setTimeout(() => {
      let role: any = 'site_manager';
      let name = 'Jean Pierre';
      
      if (email.includes('director')) {
        role = 'managing_director';
        name = 'Alice Umutoni';
      } else if (email.includes('inspector')) {
        role = 'rmb_inspector';
        name = 'Inspector Gahigi';
      } else if (email.includes('admin')) {
        role = 'admin';
        name = 'System Admin';
      }

      const mockUser: User = {
        id: '1',
        email,
        name,
        role,
        company: role === 'rmb_inspector' ? 'RMB Rwanda' : 'Rwanda Mining Corp',
        assignedMineId: 'mine-1'
      };

      onLogin(mockUser);
      toast.success(`Welcome back, ${name}!`);
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-6 shadow-[0_0_30px_rgba(212,175,55,0.3)] transform hover:scale-105 transition-transform">
            <Shield className="w-10 h-10 text-black" />
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/50">Enter your credentials to access the gold standard in mine monitoring.</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-white placeholder-white/20 transition-all"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 ml-1 flex justify-between">
                Password
                <Link to="/forgot-password" size="sm" className="text-xs text-primary hover:underline">
                  Forgot password?
                </Link>
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-white/30 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3.5 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary text-white placeholder-white/20 transition-all"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/30 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 px-1">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-white/10 bg-black/40 text-primary focus:ring-primary accent-primary" />
              <label htmlFor="remember" className="text-sm text-white/50 cursor-pointer select-none">Keep me signed in</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary hover:bg-amber-400 text-black font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-white/40">
              New to the platform?{' '}
              <Link to="/register" className="text-primary font-bold hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
          <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-3 text-center">Quick Access Roles</p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
              <span className="text-white/40">Director:</span> <span className="text-primary">director@mine.rw</span>
            </div>
            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
              <span className="text-white/40">Inspector:</span> <span className="text-primary">inspector@rmb.rw</span>
            </div>
            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
              <span className="text-white/40">Manager:</span> <span className="text-primary">manager@site.rw</span>
            </div>
            <div className="p-2 bg-black/40 rounded-lg border border-white/5">
              <span className="text-white/40">Admin:</span> <span className="text-primary">admin@system.rw</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}