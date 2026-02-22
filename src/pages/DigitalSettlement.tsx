import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Zap, Globe, Shield, Landmark, Cpu } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const frameworks = [
  {
    title: 'CBDC Integration — BCEAO Digital CFA Franc',
    icon: Landmark,
    body: 'The BCEAO (Central Bank of West African States) is piloting a digital CFA Franc (e-CFA) as part of its 2025 monetary modernization strategy. The e-CFA would enable programmable settlement, real-time cross-border clearing within WAEMU, and direct central bank settlement for tokenized securities.',
    status: 'Pilot Phase — Regulatory sandbox active',
    implications: [
      'Programmable money enables automated dividend distribution for tokenized assets',
      'Reduces T+3 settlement to near-instant for interbank transfers',
      'Aligns with BIS Project mBridge for cross-border CBDC interoperability',
    ],
  },
  {
    title: 'Stablecoin Settlement Rails',
    icon: Zap,
    body: 'USD-backed and commodity-backed stablecoins offer institutional-grade settlement alternatives where CBDC infrastructure is still developing. USDC/USDT rails enable 24/7 settlement with on-chain transparency, while CFA-pegged stablecoins (proposed by regional fintechs) could reduce forex friction for intra-ECOWAS trade.',
    status: 'Active — Multiple pilots in Senegal, Côte d\'Ivoire',
    implications: [
      'Remittance cost reduction from 7-9% to under 1% on-chain',
      'Institutional custody solutions via Fireblocks, Copper, and Anchorage',
      'Regulatory clarity evolving under BCEAO Instruction N°008-2024',
    ],
  },
  {
    title: 'Cross-Border Settlement Architecture',
    icon: Globe,
    body: 'Pan-African Payment and Settlement System (PAPSS) enables instant cross-border payments in local currencies across 54 African countries. Combined with blockchain-based settlement layers, PAPSS creates the infrastructure for tokenized asset trading across ECOWAS without USD intermediation.',
    status: 'Live — 54 countries connected',
    implications: [
      'Eliminates correspondent banking friction for intra-African investment flows',
      'Enables local-currency settlement for tokenized RWA secondary markets',
      'Reduces settlement risk through AFREXIMBANK guarantee framework',
    ],
  },
  {
    title: 'Smart Contract Settlement Protocols',
    icon: Cpu,
    body: 'Ethereum L2s (Polygon, Arbitrum) and purpose-built African chains (e.g., Mara Chain) provide programmable settlement infrastructure. Institutional-grade smart contracts automate escrow, milestone-based disbursement, and compliance checks for Senegalese infrastructure deals.',
    status: 'Development — Institutional adoption accelerating',
    implications: [
      'Automated compliance with OHADA business law via on-chain rules',
      'Multi-signature governance for JV structures and blended finance vehicles',
      'Oracle-integrated cash flow verification for revenue-backed instruments',
    ],
  },
  {
    title: 'Regulatory & Compliance Framework',
    icon: Shield,
    body: 'The WAEMU regulatory environment is actively evolving to accommodate digital settlement. BCEAO Instruction N°008-2024 establishes the framework for digital payment services, while the CREPMF (Regional Council for Public Savings and Financial Markets) is developing guidelines for tokenized securities issuance and trading.',
    status: 'In Progress — Key directives expected 2025-2026',
    implications: [
      'KYC/AML integration with regional identity systems (ECOWAS biometric ID)',
      'Custody requirements for digital assets held by institutional investors',
      'Tax treatment clarity for tokenized security dividends and capital gains',
    ],
  },
];

const DigitalSettlement = () => {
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
            <h1 className="display-lg text-sand-50 mb-3">Digital Settlement Framework</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">
              Comprehensive mapping of digital payment rails, CBDC integration, and blockchain settlement infrastructure for institutional investment across Senegal and WAEMU.
            </p>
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
                          <h4 className="label-caps text-[0.6rem] text-accent mb-3">INSTITUTIONAL IMPLICATIONS</h4>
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
