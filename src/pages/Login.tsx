import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, Shield, AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

type Mode = 'signin' | 'signup' | 'forgot';

const Login = () => {
  const { t } = useLanguage();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetState = (m: Mode) => {
    setMode(m);
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (mode === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        setError(error.message);
      } else {
        setSuccess('Password reset instructions have been sent to your institutional email. Please check your inbox.');
      }
      setLoading(false);
      return;
    }

    if (mode === 'signin') {
      const { error } = await signIn(email, password);
      if (error) {
        setError(
          error.message === 'Invalid login credentials'
            ? 'Invalid email or password. Please check your credentials.'
            : error.message
        );
      } else {
        navigate('/');
      }
    } else {
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        setLoading(false);
        return;
      }
      const { error } = await signUp(email, password, fullName, institution);
      if (error) {
        setError(error.message);
      } else {
        // Notify admin of new signup (non-blocking)
        try {
          const { VITE_SUPABASE_PROJECT_ID } = import.meta.env;
          await fetch(
            `https://${VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/notify-admin-signup`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'apikey': import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
              body: JSON.stringify({ fullName, institution, email }),
            }
          ).catch(() => {}); // silent fail — never block signup
        } catch (_) { /* silent */ }
        setSuccess('Account created. Please check your email to verify your account before signing in.');
        setMode('signin');
        setPassword('');
      }
    }
    setLoading(false);
  };

  const modeConfig = {
    signin:  { heading: t.login.title,             sub: t.login.subtitle,                              btn: t.login.submitBtn },
    signup:  { heading: 'Request Institutional Access', sub: 'Create your account to access premium intelligence.', btn: 'Create Institutional Account' },
    forgot:  { heading: 'Reset Credentials',       sub: 'Enter your institutional email to receive reset instructions.', btn: 'Send Reset Instructions' },
  };

  return (
    <div className="min-h-screen bg-atlantic-900 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, hsl(210,70%,14%) 0%, hsl(210,60%,22%) 60%, hsl(155,45%,18%) 100%)' }} />
        <div className="relative z-10">
          <Link to="/" className="flex flex-col leading-none mb-16">
            <span className="label-caps text-accent text-[0.6rem] tracking-widest mb-1">SENEGAL CAPITAL</span>
            <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
          </Link>
          <div className="mb-8">
            <div className="h-px w-10 bg-accent mb-6" />
            <h1 className="display-md text-sand-50 mb-5">Sovereign-Grade Investment Intelligence Portal</h1>
            <p className="text-sand-400 text-sm leading-relaxed">
              Access institutional research on Senegal and ECOWAS investment opportunities, real world asset structures, and digital settlement frameworks.
            </p>
          </div>
          <div className="space-y-4 mt-10">
            {['Deal Flow Intelligence & Pipeline Tracking', 'RWA & Tokenization Structuring Models', 'Stablecoin & Digital Settlement Framework Papers', 'Institutional Investor Dossiers', 'Premium PDF-Ready Research Reports'].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <span className="text-sand-300 text-sm">{f}</span>
              </div>
            ))}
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
            <ArrowLeft size={14} />
            Return to Platform
          </Link>

          {/* Mode toggle — only show sign in / request access */}
          {mode !== 'forgot' && (
            <div className="flex bg-atlantic-800 border border-sand-200/10 rounded p-1 mb-8">
              <button onClick={() => resetState('signin')} className={`flex-1 py-2 text-sm font-medium rounded transition-colors ${mode === 'signin' ? 'bg-accent text-atlantic-900' : 'text-sand-400 hover:text-sand-200'}`}>Sign In</button>
              <button onClick={() => resetState('signup')} className={`flex-1 py-2 text-sm font-medium rounded transition-colors ${mode === 'signup' ? 'bg-accent text-atlantic-900' : 'text-sand-400 hover:text-sand-200'}`}>Request Access</button>
            </div>
          )}

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-accent/10 border border-accent/30 rounded flex items-center justify-center">
                {mode === 'forgot' ? <Mail className="text-accent" size={14} /> : <Lock className="text-accent" size={14} />}
              </div>
              <span className="label-caps text-accent text-[0.6rem] tracking-widest">
                {mode === 'forgot' ? 'Password Reset' : 'Secure Portal'}
              </span>
            </div>
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-2">{modeConfig[mode].heading}</h2>
            <p className="text-sand-400 text-sm">{modeConfig[mode].sub}</p>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-500/30 rounded mb-5">
              <AlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}
          {success && (
            <div className="flex items-start gap-3 p-4 bg-emerald-950/40 border border-emerald-500/30 rounded mb-5">
              <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-emerald-300 text-sm">{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">Full Name</label>
                  <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" required className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all" />
                </div>
                <div>
                  <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">Institution</label>
                  <input type="text" value={institution} onChange={e => setInstitution(e.target.value)} placeholder="Your institution or fund name" className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all" />
                </div>
              </>
            )}

            <div>
              <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">{t.login.emailLabel}</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t.login.emailPlaceholder} required className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all" />
            </div>

            {mode !== 'forgot' && (
              <div>
                <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">{t.login.passwordLabel}</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder={t.login.passwordPlaceholder} required className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 pr-12 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-500 hover:text-sand-300 transition-colors">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signin' && (
              <div className="flex justify-end">
                <button type="button" onClick={() => resetState('forgot')} className="text-xs text-sand-500 hover:text-accent transition-colors">
                  {t.login.forgotPassword}
                </button>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full py-3.5 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {mode === 'forgot' ? <Mail size={14} /> : <Lock size={14} />}
              {loading ? 'Processing…' : modeConfig[mode].btn}
            </button>

            {mode === 'forgot' && (
              <button type="button" onClick={() => resetState('signin')} className="w-full text-center text-xs text-sand-500 hover:text-sand-300 transition-colors pt-1">
                ← Back to Sign In
              </button>
            )}
          </form>

          <div className="mt-8 pt-6 border-t border-sand-200/10">
            <div className="flex items-start gap-3 p-4 bg-atlantic-800 rounded border border-sand-200/10">
              <Shield className="text-accent/60 shrink-0 mt-0.5" size={15} />
              <p className="text-xs text-sand-500 leading-relaxed">{t.login.accessDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
