import { Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import DataCallout from '@/components/DataCallout';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/insights-hero.jpg';

const Insights = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const ip = t.insightsPage;

  const stablecoinSections = [
    { title: ip.sec1Title, body: ip.sec1Body, callout: ip.sec1Callout },
    { title: ip.sec2Title, body: ip.sec2Body, callout: ip.sec2Callout },
    { title: ip.sec3Title, body: ip.sec3Body, callout: ip.sec3Callout },
    { title: ip.sec4Title, body: ip.sec4Body, callout: ip.sec4Callout },
    { title: ip.sec5Title, body: ip.sec5Body, callout: ip.sec5Callout },
  ];

  const alignmentItems = [ip.align1, ip.align2, ip.align3, ip.align4];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Insights — Stablecoin & Digital Finance" description="Strategic analysis of BCEAO-aligned digital payment infrastructure, stablecoin frameworks, and cross-border settlement for ECOWAS." />
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <PageHeroImage src={heroImage} alt="Digital finance network across West Africa" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{ip.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{ip.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{ip.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Framework Overview */}
      <section className="py-12 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { v: 'gold' as const, l: ip.remittancesLabel, val: ip.remittancesValue, d: ip.remittancesDesc, delay: 0 },
              { v: 'blue' as const, l: ip.frictionLabel, val: ip.frictionValue, d: ip.frictionDesc, delay: 80 },
              { v: 'green' as const, l: ip.tradeLabel, val: ip.tradeValue, d: ip.tradeDesc, delay: 160 },
            ].map(s => (
              <ScrollReveal key={s.l} variant="fade-up" delay={s.delay}>
                <DataCallout variant={s.v} label={s.l} value={s.val} description={s.d} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Sections — all unlocked */}
      {stablecoinSections.map((section, index) => (
        <section key={index} className={`py-16 ${index % 2 === 0 ? 'bg-background' : 'bg-gradient-section'}`}>
          <div className="container mx-auto px-4">
            {index > 0 && <div className="section-divider mb-16" />}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <ScrollReveal variant="slide-left">
                  <h2 className="display-sm text-foreground mb-5">{section.title}</h2>
                  <p className="body-editorial text-muted-foreground mb-6">{section.body}</p>
                  <blockquote className="pullquote text-base">{section.callout}</blockquote>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="fade-up" delay={200}>
                <div className="bg-atlantic-900 rounded p-6 sticky top-24">
                  <p className="label-caps text-accent text-[0.6rem] mb-4">{ip.institutionalNote}</p>
                  <p className="text-sand-200 text-xs leading-relaxed mb-4">{ip.institutionalNoteBody}</p>
                  <div className="h-px bg-sand-200/10 mb-4" />
                  <p className="label-caps text-sand-400 text-[0.6rem] mb-2">{ip.alignmentFramework}</p>
                  <div className="space-y-1.5">
                    {alignmentItems.map(item => (
                      <div key={item} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                        <span className="text-sand-200 text-xs">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* Premium Access */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="scale">
            <Lock className="text-accent mx-auto mb-5" size={28} />
            <h2 className="font-serif text-sand-50 text-2xl font-bold mb-3">{ip.premiumTitle}</h2>
            <p className="text-sand-400 text-sm max-w-md mx-auto mb-7">{ip.premiumBody}</p>
            <Link to={user ? "/portal/investor-dossiers" : "/login"} className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
              {user ? <ArrowRight size={14} /> : <Lock size={14} />}
              {ip.premiumBtn}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Insights;
