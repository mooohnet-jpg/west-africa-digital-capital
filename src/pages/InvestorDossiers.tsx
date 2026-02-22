import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, MapPin, TrendingUp, Users, Building2, Wheat, Zap } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const countryProfiles = [
  {
    country: 'Senegal',
    gdp: '$28.4B (2024)',
    growth: '8.3% (2024e)',
    population: '18.1M',
    creditRating: 'Ba3 (Moody\'s) / B+ (S&P)',
    keySectors: ['Oil & Gas (Sangomar)', 'Agriculture', 'Digital Services', 'Tourism', 'Mining'],
    institutionalHighlights: [
      'Sangomar oil field — first production expected mid-2024, 100,000 bpd capacity',
      'SEZ program: Diamniadio, Sandiara — tax incentives for 15+ years',
      'BCEAO regional financial hub status — Dakar as gateway to WAEMU',
    ],
    icon: MapPin,
  },
  {
    country: 'Côte d\'Ivoire',
    gdp: '$70.0B (2024)',
    growth: '6.5% (2024e)',
    population: '28.9M',
    creditRating: 'Ba2 (Moody\'s) / BB- (Fitch)',
    keySectors: ['Cocoa processing', 'Construction', 'Financial services', 'Energy'],
    institutionalHighlights: [
      'Largest WAEMU economy — 40% of regional GDP',
      'Abidjan metro construction — $1.7B Alstom/Bouygues contract',
      'Eurobond issuance track record — strong institutional investor appetite',
    ],
    icon: Building2,
  },
  {
    country: 'Ghana',
    gdp: '$72.8B (2024)',
    growth: '4.7% (2024e)',
    population: '33.5M',
    creditRating: 'Ca (Moody\'s) — restructuring',
    keySectors: ['Gold mining', 'Oil & Gas', 'Cocoa', 'Fintech', 'Real estate'],
    institutionalHighlights: [
      'Post-debt restructuring opportunities — distressed asset plays',
      'Ghana Stock Exchange digital transformation underway',
      'Mobile money penetration 67% — largest fintech ecosystem in West Africa',
    ],
    icon: TrendingUp,
  },
];

const sectorBriefs = [
  {
    sector: 'Energy & Hydrocarbons',
    icon: Zap,
    overview: 'Senegal\'s emerging oil and gas sector (Greater Tortue Ahmeyim LNG, Sangomar FPSO) transforms the investment landscape. Combined with 350+ MW solar capacity and regional interconnection plans, the energy sector offers diversified exposure from upstream production to renewable infrastructure.',
    capitalOpportunity: '$12B+ pipeline through 2030',
    keyPlayers: 'Woodside Energy, BP, Fortesa, PETROSEN',
  },
  {
    sector: 'Agriculture & Agribusiness',
    icon: Wheat,
    overview: 'West Africa\'s agricultural value chains — groundnuts, rice, horticulture, fisheries — represent CFA 2.5 trillion in annual output for Senegal alone. Tokenization of agricultural assets (warehouse receipts, commodity futures) enables fractional institutional participation.',
    capitalOpportunity: '$4.2B agri-finance gap (IFC estimate)',
    keyPlayers: 'SODAGRI, CNCAS, Compagnie Sucrière',
  },
  {
    sector: 'Financial Services & Fintech',
    icon: Users,
    overview: 'The WAEMU fintech ecosystem is the fastest-growing in francophone Africa. Mobile money (Orange Money, Wave, Free Money) processes CFA 18 trillion annually. Digital banking licenses, insurance tech, and crypto-adjacent services present institutional entry points.',
    capitalOpportunity: '$2.1B addressable market (2025)',
    keyPlayers: 'Wave, Orange Money, NSIA, Oragroup',
  },
];

const InvestorDossiers = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <Link to="/portal" className="inline-flex items-center gap-1.5 text-accent text-xs mb-6 hover:text-accent-light transition-colors">
              <ArrowLeft size={12} /> Back to Portal
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">PREMIUM INTELLIGENCE</span>
            </div>
            <h1 className="display-lg text-sand-50 mb-3">Investor Dossiers</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">
              Institutional-grade country profiles, sector analysis, and mandate mapping for investment decision-making across Senegal and ECOWAS.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Country Profiles */}
        <ScrollReveal variant="fade-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-accent" />
            <h2 className="label-caps text-accent text-[0.65rem]">COUNTRY PROFILES</h2>
          </div>
        </ScrollReveal>

        <div className="space-y-6 mb-14">
          {countryProfiles.map((cp, i) => {
            const Icon = cp.icon;
            return (
              <ScrollReveal key={i} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded-lg p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-foreground text-lg font-semibold mb-3">{cp.country}</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {[
                          { label: 'GDP', value: cp.gdp },
                          { label: 'Growth', value: cp.growth },
                          { label: 'Population', value: cp.population },
                          { label: 'Rating', value: cp.creditRating },
                        ].map(stat => (
                          <div key={stat.label} className="bg-muted/50 rounded px-3 py-2">
                            <p className="text-[0.6rem] label-caps text-muted-foreground">{stat.label}</p>
                            <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {cp.keySectors.map(s => (
                          <span key={s} className="label-caps text-[0.55rem] text-accent border border-accent/20 px-2 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                      <ul className="space-y-1.5">
                        {cp.institutionalHighlights.map((h, j) => (
                          <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                            <span className="text-secondary mt-0.5">•</span><span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Sector Briefs */}
        <ScrollReveal variant="fade-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-accent" />
            <h2 className="label-caps text-accent text-[0.65rem]">SECTOR INTELLIGENCE BRIEFS</h2>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {sectorBriefs.map((sb, i) => {
            const Icon = sb.icon;
            return (
              <ScrollReveal key={i} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded-lg p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-foreground text-lg font-semibold mb-2">{sb.sector}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{sb.overview}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-muted/50 border border-border rounded px-4 py-3">
                          <p className="text-[0.6rem] label-caps text-muted-foreground mb-1">Capital Opportunity</p>
                          <p className="text-sm font-semibold text-foreground">{sb.capitalOpportunity}</p>
                        </div>
                        <div className="bg-muted/50 border border-border rounded px-4 py-3">
                          <p className="text-[0.6rem] label-caps text-muted-foreground mb-1">Key Players</p>
                          <p className="text-sm text-foreground">{sb.keyPlayers}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InvestorDossiers;
