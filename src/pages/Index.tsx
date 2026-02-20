import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Globe2, BarChart3, Zap, Wheat, Building2, Anchor } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import heroImage from '@/assets/hero-senegal.jpg';

const sectorData = [
  {
    icon: Zap,
    label: 'Energy & Gas',
    title: 'Hydrocarbons & Renewable Transition',
    summary: 'Greater Tortue Ahmeyim LNG and emerging solar capacity position Senegal as a dual-track energy exporter and domestic transition leader.',
    tag: 'High Conviction',
    tagColor: 'text-accent',
  },
  {
    icon: Anchor,
    label: 'Ports & Logistics',
    title: 'Atlantic Gateway Infrastructure',
    summary: 'Port de Dakar expansion and regional logistics corridors serve as the connective tissue of ECOWAS intra-regional trade ambitions.',
    tag: 'Strategic',
    tagColor: 'text-secondary',
  },
  {
    icon: Building2,
    label: 'Real Estate',
    title: 'Urban Development & Tourism Assets',
    summary: 'Diamniadio smart city, Saly coastal tourism, and mixed-use commercial developments attract diversified institutional real estate capital.',
    tag: 'Growing',
    tagColor: 'text-primary-light',
  },
  {
    icon: Wheat,
    label: 'Agriculture',
    title: 'Agri-Value Chain & Food Security',
    summary: 'ECOWAS food security mandates and smallholder productivity programs create structured finance and impact investment entry points.',
    tag: 'Impact',
    tagColor: 'text-emerald-500',
  },
  {
    icon: BarChart3,
    label: 'Digital Finance',
    title: 'Fintech & Digital Infrastructure',
    summary: 'BCEAO-aligned mobile money ecosystems, digital payment corridors, and emerging stablecoin frameworks define the fintech frontier.',
    tag: 'Emerging',
    tagColor: 'text-accent',
  },
  {
    icon: Globe2,
    label: 'Mining',
    title: 'Phosphates, Gold & Critical Minerals',
    summary: 'World-class phosphate deposits and gold production, increasingly structured through blended finance and commodity-backed instruments.',
    tag: 'Structural',
    tagColor: 'text-secondary',
  },
];

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 hero-image-overlay">
          <img
            src={heroImage}
            alt="Dakar coastline — West Africa capital formation"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6 animate-fade-in">
              <div className="h-px w-12 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">
                {t.hero.kicker}
              </span>
            </div>

            <h1 className="display-xl text-sand-50 mb-6 animate-fade-in-up animate-delay-100">
              {t.hero.headline}
            </h1>

            <p className="body-editorial text-sand-300 max-w-2xl mb-10 animate-fade-in-up animate-delay-200">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
              <Link
                to="/sectors"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold group"
              >
                {t.hero.cta}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-sand-200/40 text-sand-200 font-medium text-sm rounded hover:border-accent/60 hover:text-accent transition-colors"
              >
                <Shield size={14} />
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* Hero Stats Bar */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl animate-fade-in-up animate-delay-500">
            {[
              { value: '$36B+', label: 'FDI Pipeline' },
              { value: '15', label: 'ECOWAS Nations' },
              { value: '420M', label: 'Regional Market' },
            ].map(stat => (
              <div key={stat.label} className="border-l border-accent/40 pl-4">
                <div className="font-serif text-2xl font-bold text-sand-50">{stat.value}</div>
                <div className="text-xs text-sand-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in animate-delay-600">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-sand-300/60" />
          <span className="label-caps text-sand-500 text-[0.55rem]">Scroll</span>
        </div>
      </section>

      {/* ===== STRATEGIC MANIFESTO ===== */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <div className="section-divider-gold mb-16 max-w-24" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <ScrollReveal variant="fade-up">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-8 bg-accent" />
                  <span className="label-caps text-accent text-[0.65rem]">{t.manifesto.label}</span>
                </div>
                <h2 className="display-md text-foreground mb-6 leading-snug">
                  {t.manifesto.title}
                </h2>
                <p className="body-editorial text-muted-foreground mb-8">
                  {t.manifesto.body}
                </p>
                <blockquote className="pullquote mb-8">
                  "The structural transformation of West African capital markets is not a future event. It is already underway — and requires institutional frameworks equal to its ambition."
                </blockquote>
                <Link
                  to="/rwa-digital"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group"
                >
                  Read RWA & Digital Infrastructure Analysis
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            </div>

            {/* Stats Column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <ScrollReveal variant="fade-up" delay={80}>
                <DataCallout
                  variant="gold"
                  label="Projected FDI Pipeline 2024–2030"
                  value={t.manifesto.stat1}
                  description={t.manifesto.stat1Label}
                />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={160}>
                <DataCallout
                  variant="blue"
                  label="Regional Integration"
                  value={t.manifesto.stat2}
                  description={t.manifesto.stat2Label}
                />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={240}>
                <DataCallout
                  variant="green"
                  label="Market Scale"
                  value={t.manifesto.stat3}
                  description={t.manifesto.stat3Label}
                />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={320}>
                <div className="bg-card border border-border rounded p-4 flex items-start gap-3 shadow-card">
                  <TrendingUp className="text-secondary mt-0.5 shrink-0" size={18} />
                  <div>
                    <p className="label-caps text-secondary text-[0.6rem] mb-1">Macro Indicator</p>
                    <p className="text-sm text-foreground font-medium">GDP growth projected at 8–10% CAGR following hydrocarbon production ramp-up (2024–2028)</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STRATEGIC SECTORS PREVIEW ===== */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="section-divider mb-16" />

          <ScrollReveal variant="fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px w-8 bg-accent" />
                  <span className="label-caps text-accent text-[0.65rem]">{t.sectors.label}</span>
                </div>
                <h2 className="display-md text-foreground">{t.sectors.title}</h2>
              </div>
              <Link
                to="/sectors"
                className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-accent transition-colors group shrink-0"
              >
                Full Sector Analysis
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectorData.map((sector, i) => (
              <ScrollReveal key={sector.title} variant="fade-up" delay={i * 80}>
                <article className="bg-card border border-border rounded p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-muted rounded flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <sector.icon size={18} className="text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <span className={`label-caps text-[0.6rem] ${sector.tagColor} border border-current/20 px-2 py-0.5 rounded`}>
                      {sector.tag}
                    </span>
                  </div>
                  <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{sector.label}</p>
                  <h3 className="font-serif font-semibold text-foreground text-[1.05rem] mb-3 leading-snug">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {sector.summary}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RWA PREVIEW BANNER ===== */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-accent" />
                <span className="label-caps text-accent text-[0.65rem]">{t.rwa.label}</span>
              </div>
              <h2 className="display-sm text-sand-50 mb-4">{t.rwa.title}</h2>
              <p className="text-sand-300 text-sm leading-relaxed">
                {t.rwa.subtitle}
              </p>
            </div>
            <Link
              to="/rwa-digital"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold group"
            >
              Explore Framework
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY SENEGAL TEASER ===== */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4">
          <div className="section-divider mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal variant="slide-left">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-accent" />
                <span className="label-caps text-accent text-[0.65rem]">GEOPOLITICAL CONTEXT</span>
              </div>
              <h2 className="display-md text-foreground mb-6">
                Why Senegal and ECOWAS Command Institutional Attention
              </h2>
              <p className="body-editorial text-muted-foreground mb-6">
                Senegal's combination of political stability, constitutional rule-of-law, Atlantic geographic positioning, and emerging hydrocarbon wealth creates a sovereign investment profile without peer in Sub-Saharan Africa. The ECOWAS integration framework extends that logic to a $1.3 trillion combined GDP bloc.
              </p>
              <Link
                to="/why-senegal"
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group"
              >
                Read the Full Geopolitical Case
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={120}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Political Stability Index', value: 'Tier 1', sub: 'West Africa ranking' },
                  { label: 'Sovereign Credit Outlook', value: 'B+/Stable', sub: 'International assessment' },
                  { label: 'Atlantic Coastline', value: '700km', sub: 'Strategic maritime access' },
                  { label: 'Youth Population', value: '75%', sub: 'Under 35 years of age' },
                ].map(item => (
                  <div key={item.label} className="bg-card border border-border rounded p-5 shadow-card">
                    <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{item.label}</p>
                    <p className="font-serif text-2xl font-bold text-foreground">{item.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== INSTITUTIONAL CTA ===== */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="fade-up">
            <span className="label-caps text-accent text-[0.65rem] block mb-4">Institutional Access</span>
            <h2 className="font-serif text-sand-50 text-3xl font-bold mb-4">
              Access the Full Intelligence Portal
            </h2>
            <p className="text-sand-300 text-sm max-w-xl mx-auto mb-8">
              Deal flow intelligence, RWA structuring models, digital settlement frameworks, and premium research — available to verified institutional partners.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold"
            >
              <Shield size={15} />
              Request Institutional Access
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
