import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowLeft, Shield } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const Login = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Authentication would be integrated here
  };

  return (
    <div className="min-h-screen bg-atlantic-900 flex">
      {/* Left Panel – Branding */}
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
            <h1 className="display-md text-sand-50 mb-5">
              Sovereign-Grade Investment Intelligence Portal
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed">
              Access institutional research on Senegal and ECOWAS investment opportunities, real world asset structures, and digital settlement frameworks.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-4 mt-10">
            {[
              'Deal Flow Intelligence & Pipeline Tracking',
              'RWA & Tokenization Structuring Models',
              'Stablecoin & Digital Settlement Framework Papers',
              'Institutional Investor Dossiers',
              'Premium PDF-Ready Research Reports',
            ].map(feature => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
                <span className="text-sand-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex gap-2">
          <span className="label-caps text-[0.55rem] text-sand-600 border border-sand-200/10 px-2 py-1 rounded">ECOWAS</span>
          <span className="label-caps text-[0.55rem] text-sand-600 border border-sand-200/10 px-2 py-1 rounded">INSTITUTIONAL</span>
          <span className="label-caps text-[0.55rem] text-sand-600 border border-sand-200/10 px-2 py-1 rounded">SOVEREIGN</span>
        </div>
      </div>

      {/* Right Panel – Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sand-500 hover:text-sand-300 text-sm mb-10 transition-colors"
          >
            <ArrowLeft size={14} />
            Return to Platform
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-accent/10 border border-accent/30 rounded flex items-center justify-center">
                <Lock className="text-accent" size={14} />
              </div>
              <span className="label-caps text-accent text-[0.6rem] tracking-widest">Secure Portal</span>
            </div>
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-2">{t.login.title}</h2>
            <p className="text-sand-400 text-sm">{t.login.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">
                {t.login.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t.login.emailPlaceholder}
                required
                className="w-full bg-atlantic-800 border border-sand-200/15 rounded px-4 py-3 text-sand-100 text-sm placeholder-sand-600 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all"
              />
            </div>

            <div>
              <label className="label-caps text-sand-400 text-[0.65rem] block mb-2">
                {t.login.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder={t.login.passwordPlaceholder}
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

            <div className="flex justify-end">
              <button type="button" className="text-xs text-sand-500 hover:text-accent transition-colors">
                {t.login.forgotPassword}
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-colors flex items-center justify-center gap-2"
            >
              <Lock size={14} />
              {t.login.submitBtn}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-sand-200/10">
            <div className="flex items-start gap-3 p-4 bg-atlantic-800 rounded border border-sand-200/10">
              <Shield className="text-accent/60 shrink-0 mt-0.5" size={15} />
              <p className="text-xs text-sand-500 leading-relaxed">
                {t.login.accessDisclaimer}
              </p>
            </div>
            <p className="text-center text-xs text-sand-600 mt-5">
              Don't have access?{' '}
              <button className="text-accent hover:text-accent-light transition-colors font-medium">
                {t.login.requestAccess}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
