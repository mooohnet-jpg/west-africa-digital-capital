import { Globe2, Shield, TrendingUp, Users, MapPin, BarChart2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/why-senegal-hero.jpg';

const WhySenegal = () => {
  const { t } = useLanguage();
  const wp = t.whySenegalPage;

  const pillars = [
    { icon: Shield, title: wp.pillar1Title, body: wp.pillar1Body },
    { icon: Globe2, title: wp.pillar2Title, body: wp.pillar2Body },
    { icon: TrendingUp, title: wp.pillar3Title, body: wp.pillar3Body },
    { icon: Users, title: wp.pillar4Title, body: wp.pillar4Body },
    { icon: MapPin, title: wp.pillar5Title, body: wp.pillar5Body },
    { icon: BarChart2, title: wp.pillar6Title, body: wp.pillar6Body },
  ];

  const ecowasData = [
    { label: wp.ecowasStat1Label, value: wp.ecowasStat1Value, sub: wp.ecowasStat1Sub },
    { label: wp.ecowasStat2Label, value: wp.ecowasStat2Value, sub: wp.ecowasStat2Sub },
    { label: wp.ecowasStat3Label, value: wp.ecowasStat3Value, sub: wp.ecowasStat3Sub },
    { label: wp.ecowasStat4Label, value: wp.ecowasStat4Value, sub: wp.ecowasStat4Sub },
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Why Senegal — Investment Case" description="Discover why Senegal is West Africa's premier investment destination — political stability, Atlantic positioning, and ECOWAS gateway status." jsonLd={{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Why Senegal — Investment Case', author: { '@type': 'Organization', name: 'Senegal Capital Intelligence' } }} />
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <PageHeroImage src={heroImage} alt="Dakar coastline and Cap-Vert peninsula" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{wp.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{wp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{wp.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Macro Stats */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { v: 'gold' as const, l: wp.gdpLabel, val: wp.gdpValue, d: wp.gdpDesc, delay: 0 },
              { v: 'blue' as const, l: wp.fdiLabel, val: wp.fdiValue, d: wp.fdiDesc, delay: 80 },
              { v: 'green' as const, l: wp.govLabel, val: wp.govValue, d: wp.govDesc, delay: 160 },
              { v: 'gold' as const, l: wp.creditLabel, val: wp.creditValue, d: wp.creditDesc, delay: 240 },
            ].map(s => (
              <ScrollReveal key={s.l} variant="fade-up" delay={s.delay}>
                <DataCallout variant={s.v} label={s.l} value={s.val} description={s.d} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-12">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{wp.pillarsLabel}</span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.title} variant="fade-up" delay={i * 80}>
                <article className="bg-card border border-border rounded p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group h-full">
                  <div className="w-10 h-10 bg-primary/8 rounded flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                    <pillar.icon size={18} className="text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="font-serif font-semibold text-foreground text-base mb-3">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ECOWAS Context */}
      <section className="py-20 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-12">
              <div className="h-px w-8 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{wp.ecowasLabel}</span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal variant="slide-left">
              <h2 className="display-sm text-sand-50 mb-5">{wp.ecowasTitle}</h2>
              <p className="text-sand-300 text-sm leading-relaxed mb-6">{wp.ecowasBody1}</p>
              <p className="text-sand-400 text-sm leading-relaxed">{wp.ecowasBody2}</p>
            </ScrollReveal>
            <div className="grid grid-cols-2 gap-4">
              {ecowasData.map((item, i) => (
                <ScrollReveal key={item.label} variant="fade-up" delay={i * 80}>
                  <div className="bg-atlantic-800 border border-sand-200/10 rounded p-5">
                    <p className="label-caps text-sand-500 text-[0.6rem] mb-2">{item.label}</p>
                    <p className="font-serif text-sand-50 text-2xl font-bold mb-1">{item.value}</p>
                    <p className="text-xs text-sand-500">{item.sub}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pullquote */}
      <section className="py-20 bg-gradient-section">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal variant="scale">
            <blockquote className="pullquote text-center border-l-0 border-t-4 border-t-accent pt-8 px-0">
              {wp.quote}
            </blockquote>
            <p className="text-center text-sm text-muted-foreground mt-6 label-caps text-[0.65rem]">
              {wp.quoteSource}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default WhySenegal;
