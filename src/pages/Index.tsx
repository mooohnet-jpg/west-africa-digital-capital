import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Globe2, BarChart3, Zap, Wheat, Building2, Anchor } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import heroImage from '@/assets/hero-senegal.jpg';

const Index = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const sectorData = [
    { icon: Zap, label: t.sectors.energyLabel, title: t.sectors.energyTitle, summary: t.sectors.energySummary, tag: t.sectors.energyTag, tagColor: 'text-accent' },
    { icon: Anchor, label: t.sectors.portsLabel, title: t.sectors.portsTitle, summary: t.sectors.portsSummary, tag: t.sectors.portsTag, tagColor: 'text-secondary' },
    { icon: Building2, label: t.sectors.realEstateLabel, title: t.sectors.realEstateTitle, summary: t.sectors.realEstateSummary, tag: t.sectors.realEstateTag, tagColor: 'text-primary-light' },
    { icon: Wheat, label: t.sectors.agricultureLabel, title: t.sectors.agricultureTitle, summary: t.sectors.agricultureSummary, tag: t.sectors.agricultureTag, tagColor: 'text-emerald-500' },
    { icon: BarChart3, label: t.sectors.fintechLabel, title: t.sectors.fintechTitle, summary: t.sectors.fintechSummary, tag: t.sectors.fintechTag, tagColor: 'text-accent' },
    { icon: Globe2, label: t.sectors.miningLabel, title: t.sectors.miningTitle, summary: t.sectors.miningSummary, tag: t.sectors.miningTag, tagColor: 'text-secondary' },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Senegal Capital Intelligence — Sovereign Investment Research"
        description="Institutional-grade investment intelligence for Senegal and ECOWAS — deal flow, RWA tokenization, digital settlement frameworks, and sovereign capital formation."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Senegal Capital Intelligence',
          url: 'https://west-africa-digital-capital.lovable.app',
          description: 'Institutional-grade investment intelligence for Senegal and ECOWAS.',
          founder: { '@type': 'Person', name: 'Carlo Trotta' },
        }}
      />
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 hero-image-overlay">
          <img src={heroImage} alt="Dakar coastline — West Africa capital formation" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6 animate-fade-in">
              <div className="h-px w-12 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{t.hero.kicker}</span>
            </div>
            <h1 className="display-xl text-sand-50 mb-6 animate-fade-in-up animate-delay-100">{t.hero.headline}</h1>
            <p className="body-editorial text-sand-300 max-w-2xl mb-10 animate-fade-in-up animate-delay-200">{t.hero.subheadline}</p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
              <Link to="/sectors" className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold group">
                {t.hero.cta}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              {!user && (
                <Link to="/login" className="inline-flex items-center gap-2 px-7 py-3.5 border border-sand-200/40 text-sand-200 font-medium text-sm rounded hover:border-accent/60 hover:text-accent transition-colors">
                  <Shield size={14} />
                  {t.hero.ctaSecondary}
                </Link>
              )}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl animate-fade-in-up animate-delay-500">
            {[
              { value: t.hero.stat1Value, label: t.hero.stat1Label },
              { value: t.hero.stat2Value, label: t.hero.stat2Label },
              { value: t.hero.stat3Value, label: t.hero.stat3Label },
            ].map(stat => (
              <div key={stat.label} className="border-l border-accent/40 pl-4">
                <div className="font-serif text-2xl font-bold text-sand-50">{stat.value}</div>
                <div className="text-xs text-sand-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in animate-delay-600">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-sand-300/60" />
          <span className="label-caps text-sand-500 text-[0.55rem]">{t.hero.scroll}</span>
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
                <h2 className="display-md text-foreground mb-6 leading-snug">{t.manifesto.title}</h2>
                <p className="body-editorial text-muted-foreground mb-8">{t.manifesto.body}</p>
                <blockquote className="pullquote mb-8">{t.manifesto.quote}</blockquote>
                <Link to="/rwa-digital" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group">
                  {t.manifesto.readRwa}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-4">
              <ScrollReveal variant="fade-up" delay={80}>
                <DataCallout variant="gold" label={t.manifesto.stat1Label} value={t.manifesto.stat1} description={t.manifesto.stat1Label} />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={160}>
                <DataCallout variant="blue" label={t.manifesto.stat2Label} value={t.manifesto.stat2} description={t.manifesto.stat2Label} />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={240}>
                <DataCallout variant="green" label={t.manifesto.stat3Label} value={t.manifesto.stat3} description={t.manifesto.stat3Label} />
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={320}>
                <div className="bg-card border border-border rounded p-4 flex items-start gap-3 shadow-card">
                  <TrendingUp className="text-secondary mt-0.5 shrink-0" size={18} />
                  <div>
                    <p className="label-caps text-secondary text-[0.6rem] mb-1">{t.manifesto.macroLabel}</p>
                    <p className="text-sm text-foreground font-medium">{t.manifesto.macroBody}</p>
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
              <Link to="/sectors" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:text-accent transition-colors group shrink-0">
                {t.sectors.fullAnalysis}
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
                    <span className={`label-caps text-[0.6rem] ${sector.tagColor} border border-current/20 px-2 py-0.5 rounded`}>{sector.tag}</span>
                  </div>
                  <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{sector.label}</p>
                  <h3 className="font-serif font-semibold text-foreground text-[1.05rem] mb-3 leading-snug">{sector.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{sector.summary}</p>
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
              <p className="text-sand-300 text-sm leading-relaxed">{t.rwa.subtitle}</p>
            </div>
            <Link to="/rwa-digital" className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold group">
              {t.rwa.exploreBtn}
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
                <span className="label-caps text-accent text-[0.65rem]">{t.whySenegalTeaser.label}</span>
              </div>
              <h2 className="display-md text-foreground mb-6">{t.whySenegalTeaser.title}</h2>
              <p className="body-editorial text-muted-foreground mb-6">{t.whySenegalTeaser.body}</p>
              <Link to="/why-senegal" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group">
                {t.whySenegalTeaser.cta}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={120}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: t.whySenegalTeaser.stat1Label, value: t.whySenegalTeaser.stat1Value, sub: t.whySenegalTeaser.stat1Sub },
                  { label: t.whySenegalTeaser.stat2Label, value: t.whySenegalTeaser.stat2Value, sub: t.whySenegalTeaser.stat2Sub },
                  { label: t.whySenegalTeaser.stat3Label, value: t.whySenegalTeaser.stat3Value, sub: t.whySenegalTeaser.stat3Sub },
                  { label: t.whySenegalTeaser.stat4Label, value: t.whySenegalTeaser.stat4Value, sub: t.whySenegalTeaser.stat4Sub },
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
      {!user && (
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal variant="fade-up">
              <span className="label-caps text-accent text-[0.65rem] block mb-4">{t.institutionalCta.label}</span>
              <h2 className="font-serif text-sand-50 text-3xl font-bold mb-4">{t.institutionalCta.title}</h2>
              <p className="text-sand-300 text-sm max-w-xl mx-auto mb-8">{t.institutionalCta.body}</p>
              <Link to="/login" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-atlantic-900 font-bold text-sm rounded hover:bg-accent-light transition-all hover:shadow-gold">
                <Shield size={15} />
                {t.institutionalCta.btn}
              </Link>
            </ScrollReveal>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
