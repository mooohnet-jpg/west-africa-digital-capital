import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);

  useEffect(() => {
    // Check for recovery session from email link
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecovery(true);
      }
      if (event === 'SIGNED_IN' && session) {
        setIsRecovery(true);
      }
    });

    // Also check current session - email link auto-signs in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setIsRecovery(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
      setTimeout(() => navigate('/'), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-atlantic-900 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(160deg, hsl(210,70%,14%) 0%, hsl(210,60%,22%) 60%, hsl(155,45%,18%) 100%)' }}
        />
        <div className="relative z-10">
          <Link to="/" className="flex flex-col leading-none mb-16">
            <span className="label-caps text-accent text-[0.6rem] tracking-widest mb-1">SENEGAL CAPITAL</span>
            <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
          </Link>
          <div className="mb-8">
            <div className="h-px w-10 bg-accent mb-6" />
            <h1 className="display-md text-sand-50 mb-5">Secure Account Recovery</h1>
            <p className="text-sand-400 text-sm leading-relaxed">
              Set a new password for your institutional account. Choose a strong, unique password to protect your access to sovereign-grade intelligence.
            </p>
          </div>
        </div>
        <div className="relative z-10 flex gap-2">
          {['ECOWAS', 'INSTITUTIONAL', 'SOVEREIGN'].map(t => (
            <span key={t} className="label-caps text-[0.55rem] text-sand-600 border border-sand-200/10 px-2 py-1 rounded">{t}</span>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-sand-500 hover:text-sand-300 text-sm mb-10 transition-colors">
            ← Return to Platform
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-accent/10 border border-accent/30 rounded flex items-center justify-center">
                <Lock className="text-accent" size={14} />
              </div>
              <span className="label-caps text-accent text-[0.6rem] tracking-widest">Password Reset</span>
            </div>
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-2">Set New Password</h2>
            <p className="text-sand-400 text-sm">Create a new secure password for your institutional account.</p>
          </div>

          {success ? (
            <div className="flex flex-col items-center gap-4 p-8 bg-emerald-950/40 border border-emerald-500/30 rounded text-center">
              <CheckCircle2 size={36} className="text-emerald-400" />
              <div>
                <p className="text-emerald-300 font-semibold mb-1">Password Updated</p>
                <p className="text-emerald-400/70 text-sm">Redirecting you to the platform…</p>
              </div>
            </div>
          ) : !isRecovery ? (
            <div className="flex items-start gap-3 p-4 bg-atlantic-800 border border-sand-200/10 rounded">
              <AlertCircle size={15} className="text-sand-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sand-300 text-sm font-medium mb-1">Invalid Reset Link</p>
                <p className="text-sand-500 text-xs leading-relaxed">
                  This link may have expired or already been used.{' '}
                  <Link to="/login" className="text-accent hover:underline">Request a new reset link</Link>.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-500/30 rounded">
                  <AlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              )}

              <div>
                <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">New Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    required
                    className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 pr-12 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-500 hover:text-sand-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">Confirm New Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your new password"
                  required
                  className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Lock size={14} />
                {loading ? 'Updating…' : 'Update Password'}
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-sand-200/10">
            <div className="flex items-start gap-3 p-4 bg-atlantic-800 rounded border border-sand-200/10">
              <Shield className="text-accent/60 shrink-0 mt-0.5" size={15} />
              <p className="text-xs text-sand-500 leading-relaxed">
                This link is single-use and expires after 24 hours. If you did not request a password reset, your account is secure — no action is required.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
