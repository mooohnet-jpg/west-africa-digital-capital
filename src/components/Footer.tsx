import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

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
            <p className="text-sm text-sand-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3 mt-5">
              <span className="label-caps text-[0.6rem] text-sand-500 border border-sand-200/15 px-2 py-1 rounded">
                ECOWAS
              </span>
              <span className="label-caps text-[0.6rem] text-sand-500 border border-sand-200/15 px-2 py-1 rounded">
                INSTITUTIONAL
              </span>
              <span className="label-caps text-[0.6rem] text-sand-500 border border-sand-200/15 px-2 py-1 rounded">
                SOVEREIGN
              </span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="label-caps text-accent text-[0.65rem] mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'Why Senegal', href: '/why-senegal' },
                { label: 'Strategic Sectors', href: '/sectors' },
                { label: 'RWA & Digital', href: '/rwa-digital' },
                { label: 'Partnerships', href: '/partnerships' },
                { label: 'Leadership', href: '/leadership' },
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
            <h4 className="label-caps text-accent text-[0.65rem] mb-4">Intelligence Portal</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                'Deal Flow Intelligence',
                'RWA Structuring Models',
                'Digital Settlement Framework',
                'Investor Dossiers',
                'Premium Reports',
              ].map(item => (
                <li key={item}>
                  <Link to="/login" className="text-sand-500 hover:text-sand-300 transition-colors flex items-center gap-1.5">
                    <span className="text-accent/60">🔒</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8 opacity-40" />

        {/* Disclaimer */}
        <p className="text-xs text-sand-500 leading-relaxed max-w-3xl mb-6">
          {t.footer.disclaimer}
        </p>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
          <span className="text-xs text-sand-600">{t.footer.copyright}</span>
          <div className="flex gap-4 text-xs text-sand-600">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Institutional Access</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
