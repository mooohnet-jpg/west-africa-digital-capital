import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, Lock, Globe, LogOut, User, Shield, Bell } from 'lucide-react';
import { useLanguage, LANGUAGES } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const { user, signOut, loading, isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
    setUserOpen(false);
  }, [location]);

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen]);

  // Real-time pending verifications for admins
  useEffect(() => {
    if (!isAdmin || !user) { setPendingCount(0); return; }

    // Initial fetch
    const fetchPending = async () => {
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('verification_status', 'pending');
      setPendingCount(count || 0);
    };
    fetchPending();

    // Realtime subscription
    const channel = supabase
      .channel('admin-pending-verifications')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'profiles',
      }, () => {
        fetchPending();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [isAdmin, user]);

  const CONTACT_LABEL: Record<string, string> = {
    en: 'Contact', fr: 'Contact', it: 'Contatti', wo: 'Jokkoo', zh: '联系我们',
  };

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.whySenegal, href: '/why-senegal' },
    { label: t.nav.sectors, href: '/sectors' },
    { label: t.nav.rwa, href: '/rwa-digital' },
    { label: t.nav.partnerships, href: '/partnerships' },
    { label: t.nav.insights, href: '/insights' },
    { label: t.nav.leadership, href: '/leadership' },
    { label: 'Deal Flow', href: '/deal-flow' },
    { label: CONTACT_LABEL[language] ?? CONTACT_LABEL.en, href: '/contact' },
  ];

  const currentLang = LANGUAGES.find(l => l.code === language);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-atlantic-900/95 backdrop-blur-md shadow-lg border-b border-sand-200/10'
          : 'bg-atlantic-900/80 backdrop-blur-sm'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16 gap-6 xl:gap-8">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group shrink-0">
            <span className="label-caps text-accent tracking-widest text-[0.58rem] opacity-90">
              SENEGAL CAPITAL
            </span>
            <span className="font-serif text-sand-50 text-base font-bold tracking-tight group-hover:text-accent transition-colors">
              Intelligence
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'px-2 xl:px-3 py-2 text-[0.78rem] font-medium tracking-wide transition-colors duration-200 rounded whitespace-nowrap',
                  location.pathname === link.href
                    ? 'text-accent'
                    : 'text-sand-300 hover:text-sand-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-3 ml-auto shrink-0">

            {/* Admin notification bell */}
            {isAdmin && (
              <Link to="/admin" className="relative p-2 text-sand-300 hover:text-accent transition-colors">
                <Bell size={16} />
                {pendingCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 flex items-center justify-center bg-destructive text-destructive-foreground text-[0.6rem] font-bold rounded-full px-1">
                    {pendingCount}
                  </span>
                )}
              </Link>
            )}

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => { setLangOpen(!langOpen); setUserOpen(false); }}
                className="flex items-center justify-between gap-1.5 w-[132px] px-3 py-1.5 text-sand-300 hover:text-accent transition-colors text-sm font-medium rounded border border-sand-200/20 hover:border-accent/40"
              >
                <Globe size={13} className="shrink-0" />
                <span className="flex-1 truncate text-left">{currentLang?.flag} {currentLang?.nativeLabel}</span>
                <ChevronDown size={12} className={cn('shrink-0 transition-transform', langOpen && 'rotate-180')} />
              </button>

              {langOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-44 bg-atlantic-800 border border-sand-200/10 rounded shadow-xl overflow-hidden z-50"
                  role="listbox"
                  aria-label="Language"
                  onKeyDown={(e) => {
                    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'));
                    const idx = items.findIndex(el => el === document.activeElement);
                    if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1 + items.length) % items.length]?.focus(); }
                    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx - 1 + items.length) % items.length]?.focus(); }
                    else if (e.key === 'Escape') { setLangOpen(false); }
                  }}
                >
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang.code}
                      role="option"
                      aria-selected={language === lang.code}
                      ref={language === lang.code ? (el) => el?.focus() : undefined}
                      onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                      className={cn(
                        'w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-all duration-150 border-l-2 focus-visible:outline-none',
                        language === lang.code
                          ? 'bg-accent/25 text-accent font-medium border-l-accent'
                          : 'border-l-transparent text-sand-200 hover:bg-accent/20 hover:text-accent hover:border-l-accent focus-visible:bg-accent/20 focus-visible:text-accent focus-visible:border-l-accent'
                      )}

                    >
                      <span>{lang.flag}</span>
                      <span>{lang.nativeLabel}</span>
                      {language === lang.code && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth control */}
            {!loading && (
              user ? (
                <div className="relative">
                  <button
                    onClick={() => { setUserOpen(!userOpen); setLangOpen(false); }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-primary/30 border border-primary/40 text-sand-200 text-sm font-medium rounded hover:bg-primary/50 transition-colors"
                  >
                    <User size={13} className="text-accent" />
                    <span className="max-w-[120px] truncate text-sand-200 text-xs">
                      {user.email?.split('@')[0]}
                    </span>
                    <ChevronDown size={12} className={cn('transition-transform', userOpen && 'rotate-180')} />
                  </button>
                  {userOpen && (
                    <div className="absolute right-0 top-full mt-2 w-52 bg-atlantic-800 border border-sand-200/10 rounded shadow-xl overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-sand-200/10">
                        <p className="label-caps text-accent text-[0.55rem] mb-0.5">{t.nav.authenticated}</p>
                        <p className="text-sand-300 text-xs truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/portal"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-sand-200 hover:bg-atlantic-700 hover:text-sand-50 transition-colors"
                      >
                        {t.nav.myPortal}
                      </Link>
                      <Link
                        to="/deal-flow"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-sand-200 hover:bg-atlantic-700 hover:text-sand-50 transition-colors"
                      >
                        {t.nav.dealFlowIntelligence}
                      </Link>
                      <Link
                        to="/report"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-sand-200 hover:bg-atlantic-700 hover:text-sand-50 transition-colors"
                      >
                        {t.nav.premiumReports}
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-accent hover:bg-accent/10 transition-colors"
                        >
                          <Shield size={13} />
                          Admin Dashboard
                          {pendingCount > 0 && (
                            <span className="ml-auto min-w-[16px] h-4 flex items-center justify-center bg-destructive text-destructive-foreground text-[0.55rem] font-bold rounded-full px-1">
                              {pendingCount}
                            </span>
                          )}
                        </Link>
                      )}
                      <div className="border-t border-sand-200/10">
                        <button
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-red-950/30 transition-colors"
                        >
                          <LogOut size={13} />
                          {t.nav.signOut}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors"
                >
                  <Lock size={13} />
                  {t.nav.login}
                </Link>
              )
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden ml-auto text-sand-200 hover:text-accent transition-colors p-1"

            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-atlantic-900 border-t border-sand-200/10 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <div className="container mx-auto px-4 py-3 pb-10 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'py-3 px-2 text-sm font-medium border-b border-sand-200/10 transition-colors',
                  location.pathname === link.href
                    ? 'text-accent'
                    : 'text-sand-200 hover:text-accent'
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* Mobile Language */}
            <div className="pt-3 pb-1">
              <p className="label-caps text-sand-500 mb-2">Language</p>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={cn(
                      'px-3 py-1.5 text-xs rounded border transition-colors',
                      language === lang.code
                        ? 'border-accent text-accent bg-accent/10'
                        : 'border-sand-200/20 text-sand-300 hover:border-sand-200/50'
                    )}
                  >
                    {lang.flag} {lang.nativeLabel}
                  </button>
                ))}
              </div>
            </div>
            {!loading && (
              user ? (
                <div className="space-y-2 mt-3">
                   <Link to="/portal" className="flex items-center justify-center gap-2 px-4 py-3 border border-primary/30 text-sand-200 text-sm font-medium rounded">
                    {t.nav.myPortal}
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="flex items-center justify-center gap-2 px-4 py-3 border border-accent/30 text-accent text-sm font-medium rounded">
                      <Shield size={14} />
                      Admin {pendingCount > 0 && `(${pendingCount})`}
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-500/30 text-red-400 text-sm font-medium rounded"
                  >
                    <LogOut size={14} />
                    {t.nav.signOut}
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="mt-3 flex items-center justify-center gap-2 px-4 py-3 bg-accent text-atlantic-900 text-sm font-bold rounded"
                >
                  <Lock size={14} />
                  {t.nav.login}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
