import { Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';

interface AuthGateProps {
  children?: React.ReactNode;
}

const AuthGate = ({ children }: AuthGateProps) => {
  const { t } = useLanguage();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // If still loading auth state, show nothing to avoid flash
  if (loading) {
    return (
      <div className="h-48 flex items-center justify-center">
        <div className="w-5 h-5 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  // If authenticated, render children directly
  if (user) {
    return <>{children}</>;
  }

  // Otherwise, gate it
  return (
    <div className="relative">
      {/* Blurred preview */}
      {children && (
        <div className="locked-blur pointer-events-none select-none opacity-60 max-h-60 overflow-hidden">
          {children}
        </div>
      )}

      {/* Gate overlay */}
      <div className="relative bg-atlantic-900 border border-gold-600/30 rounded p-10 text-center">
        <div className="flex justify-center mb-5">
          <div
            className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center"
            style={{ animation: 'pulseGold 2s ease-in-out infinite' }}
          >
            <Lock className="text-accent" size={22} />
          </div>
        </div>
        <h3 className="font-serif text-sand-50 text-xl font-semibold mb-3">
          {t.auth.lockedTitle}
        </h3>
        <p className="text-sand-400 text-sm leading-relaxed max-w-md mx-auto mb-7">
          {t.auth.lockedBody}
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors"
        >
          <Lock size={14} />
          {t.auth.loginBtn}
        </Link>
      </div>
    </div>
  );
};

export default AuthGate;
