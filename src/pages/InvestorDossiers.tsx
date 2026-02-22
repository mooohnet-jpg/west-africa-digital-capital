import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, MapPin, TrendingUp, Users, Building2, Wheat, Zap } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/i18n/LanguageContext';

const InvestorDossiers = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const p = t.investorDossiersPage;

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  const countryProfiles = [
    {
      country: p.senegalName, gdp: p.senegalGDP, growth: p.senegalGrowth, population: p.senegalPop, creditRating: p.senegalRating,
      keySectors: p.senegalSectors.split(','),
      institutionalHighlights: [p.senegalH1, p.senegalH2, p.senegalH3],
      icon: MapPin,
    },
    {
      country: p.civName, gdp: p.civGDP, growth: p.civGrowth, population: p.civPop, creditRating: p.civRating,
      keySectors: p.civSectors.split(','),
      institutionalHighlights: [p.civH1, p.civH2, p.civH3],
      icon: Building2,
    },
    {
      country: p.ghanaName, gdp: p.ghanaGDP, growth: p.ghanaGrowth, population: p.ghanaPop, creditRating: p.ghanaRating,
      keySectors: p.ghanaSectors.split(','),
      institutionalHighlights: [p.ghanaH1, p.ghanaH2, p.ghanaH3],
      icon: TrendingUp,
    },
  ];

  const sectorBriefs = [
    { sector: p.energySector, icon: Zap, overview: p.energyOverview, capitalOpportunity: p.energyCapOpp, keyPlayers: p.energyPlayers },
    { sector: p.agriSector, icon: Wheat, overview: p.agriOverview, capitalOpportunity: p.agriCapOpp, keyPlayers: p.agriPlayers },
    { sector: p.fintechSector, icon: Users, overview: p.fintechOverview, capitalOpportunity: p.fintechCapOpp, keyPlayers: p.fintechPlayers },
  ];

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <Link to="/portal" className="inline-flex items-center gap-1.5 text-accent text-xs mb-6 hover:text-accent-light transition-colors">
              <ArrowLeft size={12} /> {p.backToPortal}
            </Link>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{p.headerLabel}</span>
            </div>
            <h1 className="display-lg text-sand-50 mb-3">{p.headerTitle}</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">{p.headerDesc}</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <ScrollReveal variant="fade-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-accent" />
            <h2 className="label-caps text-accent text-[0.65rem]">{p.countryProfilesLabel}</h2>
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
                          { label: p.gdpLabel, value: cp.gdp },
                          { label: p.growthLabel, value: cp.growth },
                          { label: p.populationLabel, value: cp.population },
                          { label: p.ratingLabel, value: cp.creditRating },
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

        <ScrollReveal variant="fade-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-accent" />
            <h2 className="label-caps text-accent text-[0.65rem]">{p.sectorBriefsLabel}</h2>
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
                          <p className="text-[0.6rem] label-caps text-muted-foreground mb-1">{p.capitalOppLabel}</p>
                          <p className="text-sm font-semibold text-foreground">{sb.capitalOpportunity}</p>
                        </div>
                        <div className="bg-muted/50 border border-border rounded px-4 py-3">
                          <p className="text-[0.6rem] label-caps text-muted-foreground mb-1">{p.keyPlayersLabel}</p>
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
