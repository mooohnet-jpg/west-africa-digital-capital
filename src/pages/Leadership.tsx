import { Lock, Globe, Briefcase, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import AuthGate from '@/components/AuthGate';
import ScrollReveal from '@/components/ScrollReveal';
import SEOHead from '@/components/SEOHead';
import PageHeroImage from '@/components/PageHeroImage';
import heroImage from '@/assets/leadership-hero.jpg';
import carloPortrait from '@/assets/carlo-portrait.jpg';

const Leadership = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const lp = t.leadershipPage;

  const leaders = [
    { name: lp.leader1Name, title: lp.leader1Title, context: lp.leader1Context, focus: lp.leader1Focus, locked: false },
    { name: lp.leader2Name, title: lp.leader2Title, context: lp.leader2Context, focus: lp.leader2Focus, locked: false },
    { name: lp.leader3Name, title: lp.leader3Title, context: lp.leader3Context, focus: lp.leader3Focus, locked: false },
    { name: lp.leader4Name, title: lp.leader4Title, context: lp.leader4Context, focus: lp.leader4Focus, locked: true },
  ];

  const ministers = [
    { name: lp.minister1Name, title: lp.minister1Title, context: lp.minister1Context, focus: lp.minister1Focus },
    { name: lp.minister2Name, title: lp.minister2Title, context: lp.minister2Context, focus: lp.minister2Focus },
    { name: lp.minister3Name, title: lp.minister3Title, context: lp.minister3Context, focus: lp.minister3Focus },
    { name: lp.minister4Name, title: lp.minister4Title, context: lp.minister4Context, focus: lp.minister4Focus },
    { name: lp.minister5Name, title: lp.minister5Title, context: lp.minister5Context, focus: lp.minister5Focus },
    { name: lp.minister6Name, title: lp.minister6Title, context: lp.minister6Context, focus: lp.minister6Focus },
    { name: lp.minister7Name, title: lp.minister7Title, context: lp.minister7Context, focus: lp.minister7Focus },
    { name: lp.minister8Name, title: lp.minister8Title, context: lp.minister8Context, focus: lp.minister8Focus },
  ];

  const services = [
    { icon: Globe, title: lp.svc1Title, desc: lp.svc1Desc, color: 'primary' },
    { icon: Briefcase, title: lp.svc3Title, desc: lp.svc3Desc, color: 'accent' },
    { icon: Award, title: lp.svc4Title, desc: lp.svc4Desc, color: 'primary' },
  ];

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Leadership — Senegal Capital Intelligence" description="Meet the leadership driving sovereign investment research and financial innovation for Senegal and West Africa." jsonLd={{ '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Leadership' }} />
      {/* Header */}
      <section className="relative py-24 bg-atlantic-900 overflow-hidden">
        <PageHeroImage src={heroImage} alt="Government building facade at blue hour" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{lp.headerLabel}</span>
            </div>
            <div className="max-w-2xl">
              <h1 className="display-lg text-sand-50 mb-5">{lp.headerTitle}</h1>
              <p className="text-sand-300 body-editorial">{lp.headerBody}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Leader Profiles */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-6">
            {leaders.map((leader, index) => (
              <ScrollReveal key={leader.name} variant="fade-up" delay={index * 80}>
                {leader.locked ? (
                  <AuthGate>
                    <div className="p-6">
                      <h3 className="font-serif text-foreground text-xl">{leader.name}</h3>
                      <p className="text-muted-foreground text-sm">{leader.title}</p>
                    </div>
                  </AuthGate>
                ) : (
                  <article className="bg-card border border-border rounded p-8 shadow-card">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                      <div className="lg:col-span-1">
                        <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                          <span className="font-serif text-primary text-xl font-bold">
                            {leader.name.split(' ').slice(-1)[0][0]}
                          </span>
                        </div>
                        <h3 className="font-serif font-bold text-foreground text-lg mb-1">{leader.name}</h3>
                        <p className="text-xs text-accent font-medium">{leader.title}</p>
                      </div>
                      <div className="lg:col-span-2">
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-3">{lp.institutionalContext}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{leader.context}</p>
                      </div>
                      <div className="lg:col-span-1">
                        <div className="data-callout h-full">
                          <p className="label-caps text-muted-foreground text-[0.6rem] mb-2">{lp.policyFocus}</p>
                          <p className="text-sm text-foreground">{leader.focus}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal variant="fade-up" delay={100}>
            <div className="mt-12 p-6 bg-muted rounded border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">{lp.disclaimer.split('.')[0]}.</strong> {lp.disclaimer.split('.').slice(1).join('.')}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Ministers */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-primary" />
              <span className="label-caps text-primary text-[0.65rem]">{lp.ministersLabel}</span>
            </div>
            <h2 className="display-sm text-foreground mb-10">{lp.ministersLabel}</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ministers.map((min, index) => (
              <ScrollReveal key={min.name} variant="fade-up" delay={index * 80}>
                <article className="bg-card border border-border rounded p-6 shadow-card h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
                      <span className="font-serif text-secondary text-lg font-bold">
                        {min.name.split(' ').slice(-1)[0][0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-foreground text-base mb-0.5">{min.name}</h3>
                      <p className="text-xs text-accent font-medium">{min.title}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{min.context}</p>
                  <div className="data-callout">
                    <p className="label-caps text-muted-foreground text-[0.6rem] mb-1">{lp.policyFocus}</p>
                    <p className="text-sm text-foreground">{min.focus}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Hero */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{lp.advisorLabel}</span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal variant="fade-up" delay={80}>
              <div>
                <h2 className="display-md text-foreground mb-3">Carlo Trotta</h2>
                <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-6">{lp.carloSubtitle}</p>
                <p className="body-editorial text-muted-foreground mb-5">{lp.carloBio1}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">{lp.carloBio2}</p>
                <blockquote className="pullquote mb-10">{lp.carloQuote}</blockquote>
                <Link to="/access-request" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm rounded hover:bg-primary-light transition-colors">
                  {lp.requestSession} <ArrowRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="scale" delay={160}>
              <div className="relative">
                <img src={carloPortrait} alt="Carlo Trotta — Strategic Advisor" loading="lazy" className="w-full h-96 lg:h-[520px] object-cover rounded shadow-card" />
                <div className="absolute -bottom-6 -left-6 bg-card border border-border shadow-card p-6 rounded">
                  <div className="font-serif font-bold text-3xl text-primary">20+</div>
                  <div className="text-xs font-semibold text-foreground/80 mt-1">{lp.yearsLabel}</div>
                  <div className="text-[0.6rem] text-muted-foreground uppercase tracking-wide">{lp.yearsSub}</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">{lp.servicesLabel}</span>
            </div>
            <h2 className="display-sm text-foreground mb-12">{lp.servicesTitle}</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className={`w-12 h-12 rounded flex items-center justify-center mb-5 ${
                    svc.color === 'primary' ? 'bg-primary/10 text-primary' :
                    svc.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                    'bg-accent/10 text-accent'
                  }`}>
                    <svc.icon size={20} />
                  </div>
                  <h3 className="font-serif font-semibold text-xl text-foreground mb-3">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Amar Baila Niang Profile */}
      <section className="py-20 bg-background border-y border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">{lp.amarLabel}</span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal variant="fade-up" delay={80}>
              <div>
                <h2 className="display-md text-foreground mb-3">Amar Baila Niang</h2>
                <p className="text-sm font-semibold text-secondary uppercase tracking-wider mb-6">{lp.amarSubtitle}</p>
                <p className="body-editorial text-muted-foreground mb-5">{lp.amarBio1}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">{lp.amarBio2}</p>
                <blockquote className="pullquote mb-10">{lp.amarQuote}</blockquote>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="scale" delay={160}>
              <div className="space-y-6">
                <div className="bg-card border border-border rounded p-8 shadow-card">
                  <div className="font-serif font-bold text-3xl text-primary">25+</div>
                  <div className="text-xs font-semibold text-foreground/80 mt-1">{lp.amarYearsLabel}</div>
                  <div className="text-[0.6rem] text-muted-foreground uppercase tracking-wide">{lp.amarYearsSub}</div>
                </div>
                <div className="bg-card border border-border rounded p-6 shadow-card">
                  <h3 className="font-serif text-foreground font-semibold text-base mb-3">{lp.collaborationTitle}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{lp.collaborationBody}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Investor Dossiers CTA */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal variant="scale">
            <Lock className="text-accent mx-auto mb-4" size={24} />
            <h2 className="font-serif text-sand-50 text-xl font-bold mb-3">{lp.dossiersTitle}</h2>
            <p className="text-sand-400 text-sm max-w-sm mx-auto mb-6">{lp.dossiersBody}</p>
            <Link to={user ? "/portal/investor-dossiers" : "/login"} className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-atlantic-900 font-semibold text-sm rounded hover:bg-accent-light transition-colors">
              {user ? <ArrowRight size={13} /> : <Lock size={13} />}
              {lp.dossiersBtn}
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
