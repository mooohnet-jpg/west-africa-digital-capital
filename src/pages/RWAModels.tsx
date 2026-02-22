import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Layers, Shield, TrendingUp, Globe, FileText } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { useLanguage } from '@/i18n/LanguageContext';

const RWAModels = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const p = t.rwaModelsPage;

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  const models = [
    {
      title: p.sukukTitle, description: p.sukukDesc,
      suitableFor: [p.suitSovereign, p.suitInfraSPV, p.suitIslamicInst],
      keyMetrics: { label: p.sukukMetricLabel, value: p.sukukMetricValue },
      icon: Layers,
    },
    {
      title: p.jvTitle, description: p.jvDesc,
      suitableFor: [p.suitDFI, p.suitPE, p.suitStrategic],
      keyMetrics: { label: p.jvMetricLabel, value: p.jvMetricValue },
      icon: Globe,
    },
    {
      title: p.blendedTitle, description: p.blendedDesc,
      suitableFor: [p.suitPension, p.suitInsurance, p.suitSWF],
      keyMetrics: { label: p.blendedMetricLabel, value: p.blendedMetricValue },
      icon: TrendingUp,
    },
    {
      title: p.tokenizedTitle, description: p.tokenizedDesc,
      suitableFor: [p.suitDigitalFund, p.suitFamilyOffice, p.suitRetail],
      keyMetrics: { label: p.tokenizedMetricLabel, value: p.tokenizedMetricValue },
      icon: Shield,
    },
    {
      title: p.revBondTitle, description: p.revBondDesc,
      suitableFor: [p.suitFixedIncome, p.suitInfraFund, p.suitCentralBank],
      keyMetrics: { label: p.revBondMetricLabel, value: p.revBondMetricValue },
      icon: FileText,
    },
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
          {models.map((m, i) => {
            const Icon = m.icon;
            return (
              <ScrollReveal key={i} variant="fade-up" delay={i * 80}>
                <div className="bg-card border border-border rounded-lg p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-serif text-foreground text-lg font-semibold mb-2">{m.title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{m.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {m.suitableFor.map(s => (
                          <span key={s} className="label-caps text-[0.6rem] text-accent border border-accent/20 px-2 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                      <div className="bg-muted/50 border border-border rounded px-4 py-3 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{m.keyMetrics.label}</span>
                        <span className="font-serif text-foreground font-semibold">{m.keyMetrics.value}</span>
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

export default RWAModels;
