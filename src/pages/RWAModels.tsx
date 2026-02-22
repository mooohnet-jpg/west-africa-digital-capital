import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Layers, Shield, TrendingUp, Globe, FileText } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const models = [
  {
    title: 'Sukuk (Islamic Bond) Structures',
    description: 'Sharia-compliant asset-backed securities enabling infrastructure and real estate financing across WAEMU markets. Senegal issued West Africa\'s first sovereign Sukuk in 2014 (CFA 100 billion), establishing precedent for institutional Islamic finance.',
    suitableFor: ['Sovereign issuers', 'Infrastructure SPVs', 'Islamic institutional investors'],
    keyMetrics: { label: 'Total Sukuk Issuance (Senegal)', value: 'CFA 500B+' },
    icon: Layers,
  },
  {
    title: 'Joint Venture (JV) Frameworks',
    description: 'Structured co-investment vehicles pairing international capital with local operating partners. JV structures address local content requirements under Senegalese investment code while providing foreign investors with operational expertise and regulatory navigation.',
    suitableFor: ['DFIs & bilateral agencies', 'Private equity funds', 'Strategic corporate investors'],
    keyMetrics: { label: 'Avg. JV Equity Split', value: '60/40' },
    icon: Globe,
  },
  {
    title: 'Blended Finance Vehicles',
    description: 'Catalytic capital structures combining concessional DFI funding with commercial returns. IFC and AfDB blended facilities de-risk Senegalese infrastructure projects, enabling institutional investors to participate at target returns of 12-18% IRR.',
    suitableFor: ['Pension funds', 'Insurance companies', 'Sovereign wealth funds'],
    keyMetrics: { label: 'Leverage Ratio (Concessional:Commercial)', value: '1:4' },
    icon: TrendingUp,
  },
  {
    title: 'Tokenized Real World Asset (RWA) Structures',
    description: 'Digital securities representing fractional ownership of physical assets — real estate, mining concessions, agricultural land. Tokenization enables 24/7 secondary market liquidity, programmable dividend distribution, and cross-border settlement via blockchain rails.',
    suitableFor: ['Digital asset funds', 'Family offices', 'Retail institutional platforms'],
    keyMetrics: { label: 'Projected RWA Market (Africa, 2030)', value: '$50B+' },
    icon: Shield,
  },
  {
    title: 'Infrastructure Revenue Bonds',
    description: 'Project finance instruments backed by toll road, port, or energy revenue streams. Senegal\'s toll highway concessions (Autoroute de l\'Avenir) and AIBD airport generate predictable cash flows suitable for bond structuring with credit enhancement from MIGA/AfDB guarantees.',
    suitableFor: ['Fixed-income institutional investors', 'Infrastructure funds', 'Central banks'],
    keyMetrics: { label: 'Avg. Coupon Range', value: '6.5–9.2%' },
    icon: FileText,
  },
];

const RWAModels = () => {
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
            <h1 className="display-lg text-sand-50 mb-3">RWA Structuring Models</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">
              Institutional-grade structuring frameworks for Real World Asset investment across Senegal and ECOWAS. Each model includes regulatory mapping, capital stack analysis, and Asian partnership alignment.
            </p>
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
