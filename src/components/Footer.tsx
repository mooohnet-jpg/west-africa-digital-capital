import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';

const Footer = () => {
  const { t, language } = useLanguage();
  const lang = language;
  const f = t.footer;
  const { user } = useAuth();

  // If logged in, intelligence links go to portal; otherwise to login
  const intelHref = user ? '/portal' : '/login';

  return (
    <footer className="bg-atlantic-900 text-sand-300 border-t border-sand-200/10">
      <div className="container mx-auto px-4 py-14">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <span className="label-caps text-accent text-[0.6rem] tracking-widest block mb-1">SENEGAL CAPITAL</span>
              <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
            </div>
            <p className="text-sm text-sand-300 leading-relaxed max-w-sm">
              {f.tagline}
            </p>
            <div className="flex gap-3 mt-5">
              {['ECOWAS', 'INSTITUTIONAL', 'SOVEREIGN'].map(tag => (
                <span key={tag} className="label-caps text-[0.6rem] text-sand-400 border border-sand-200/20 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="label-caps text-accent text-[0.65rem] mb-4">{f.platformLabel}</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: f.linkHome, href: '/' },
                { label: f.linkWhySenegal, href: '/why-senegal' },
                { label: f.linkSectors, href: '/sectors' },
                { label: f.linkRwa, href: '/rwa-digital' },
                { label: f.linkPartnerships, href: '/partnerships' },
                { label: f.linkLeadership, href: '/leadership' },
                { label: ({ en: 'Contact', fr: 'Contact', it: 'Contatti', wo: 'Jokkoo', zh: '联系我们' } as Record<string, string>)[lang] ?? 'Contact', href: '/contact' },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="text-sand-400 hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Intelligence */}
          <div>
            <h4 className="label-caps text-accent text-[0.65rem] mb-4">{f.intelligenceLabel}</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: f.intelDealFlow, href: user ? '/deal-flow' : '/login' },
                { label: f.intelRwaModels, href: user ? '/portal/rwa-models' : '/login' },
                { label: f.intelDigitalSettlement, href: user ? '/portal/digital-settlement' : '/login' },
                { label: f.intelDossiers, href: user ? '/portal/investor-dossiers' : '/login' },
                { label: f.intelPremiumReports, href: user ? '/portal/premium-reports' : '/login' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sand-400 hover:text-sand-200 transition-colors flex items-center gap-1.5">
                    {!user && <span className="text-accent/60">🔒</span>} {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8 opacity-40" />

        {/* Disclaimer */}
        <p className="text-xs text-sand-400 leading-relaxed max-w-3xl mb-6">
          {f.disclaimer}
        </p>

        {/* Credits */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <div className="h-px w-8 bg-accent/40" />
            <p className="text-sm text-sand-300 leading-relaxed text-center">
              {lang === 'fr' ? 'Plateforme conçue et initiée par' : lang === 'zh' ? '平台由以下人员构建和发起' : lang === 'it' ? 'Piattaforma progettata e avviata da' : lang === 'wo' ? 'Palaatfóorm bi sàkk te tàmbli na ko' : 'Platform built and initiated by'}{' '}
              <span className="text-accent font-bold">Carlo Trotta</span>{' '}
              — {lang === 'fr' ? 'pionnier d\'une nouvelle économie pour l\'indépendance financière de l\'Afrique.' : lang === 'zh' ? '非洲金融独立新经济的开拓者。' : lang === 'it' ? 'pioniere di una nuova economia per l\'indipendenza finanziaria dell\'Africa.' : lang === 'wo' ? 'pionye bu koom-koom bu bees ngir tembte alalu Afrik.' : 'pioneering a new economy empowering Africa\'s financial independence.'}
            </p>
            <div className="h-px w-8 bg-accent/40" />
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <span className="text-xs text-sand-500">{f.copyright}</span>
          <div className="flex gap-4 text-xs text-sand-500">
            <Link to="/privacy-policy" className="hover:text-sand-300 transition-colors">{f.privacyPolicy}</Link>
            <Link to="/terms-of-use" className="hover:text-sand-300 transition-colors">{f.termsOfUse}</Link>
            <Link to="/institutional-access" className="hover:text-sand-300 transition-colors">{f.institutionalAccess}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
