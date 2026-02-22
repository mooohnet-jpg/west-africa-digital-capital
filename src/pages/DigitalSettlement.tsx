import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Zap, Globe, Shield, Landmark, Cpu } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/i18n/LanguageContext';

const DigitalSettlement = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const p = t.digitalSettlementPage;

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  const frameworks = [
    { title: p.cbdcTitle, icon: Landmark, body: p.cbdcBody, status: p.cbdcStatus, implications: [p.cbdcImp1, p.cbdcImp2, p.cbdcImp3] },
    { title: p.stablecoinTitle, icon: Zap, body: p.stablecoinBody, status: p.stablecoinStatus, implications: [p.stableImp1, p.stableImp2, p.stableImp3] },
    { title: p.crossBorderTitle, icon: Globe, body: p.crossBorderBody, status: p.crossBorderStatus, implications: [p.crossImp1, p.crossImp2, p.crossImp3] },
    { title: p.smartTitle, icon: Cpu, body: p.smartBody, status: p.smartStatus, implications: [p.smartImp1, p.smartImp2, p.smartImp3] },
    { title: p.regTitle, icon: Shield, body: p.regBody, status: p.regStatus, implications: [p.regImp1, p.regImp2, p.regImp3] },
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

      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8 max-w-4xl">
          {frameworks.map((f, i) => {
            const Icon = f.icon;
            return (
              <ScrollReveal key={i} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded-lg overflow-hidden shadow-card">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-secondary" />
                      </div>
                      <div className="flex-1">
                        <h2 className="font-serif text-foreground text-lg font-semibold mb-1">{f.title}</h2>
                        <span className="label-caps text-[0.6rem] text-secondary">{f.status}</span>
                        <p className="text-sm text-muted-foreground leading-relaxed mt-3 mb-4">{f.body}</p>
                        <div className="bg-muted/50 border border-border rounded p-4">
                          <h4 className="label-caps text-[0.6rem] text-accent mb-3">{p.institutionalImplications}</h4>
                          <ul className="space-y-2">
                            {f.implications.map((imp, j) => (
                              <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                                <span className="text-secondary mt-0.5">•</span>
                                <span>{imp}</span>
                              </li>
                            ))}
                          </ul>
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

export default DigitalSettlement;
