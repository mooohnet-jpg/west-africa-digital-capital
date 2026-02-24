import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Shield, Loader2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useRef, useState } from 'react';

const REPORT_DATE = 'February 2026';
const REPORT_NUMBER = 'SCI-RWA-2026-001';

const RWAPdf = () => {
  const { t, language } = useLanguage();
  const contentRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current || downloading) return;
    setDownloading(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const opt = {
        margin: 0,
        filename: `SCI-RWA-Report-${language.toUpperCase()}-2026.pdf`,
        image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
      };
      await html2pdf().set(opt).from(contentRef.current).save();
    } catch (err) {
      console.error('PDF download failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  const labels = language === 'fr' ? { back: 'Retour à ARR & Numérique', download: 'Télécharger le PDF', downloading: 'Génération…' } :
                 language === 'zh' ? { back: '返回实物资产与数字化', download: '下载PDF', downloading: '生成中…' } :
                 { back: 'Back to RWA & Digital', download: 'Download PDF', downloading: 'Generating…' };

  return (
    <div className="min-h-screen bg-muted/60 pt-16">
      {/* Toolbar */}
      <div className="print:hidden bg-atlantic-900 border-b border-sand-200/10 py-3">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/rwa-digital" className="inline-flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm transition-colors">
            <ArrowLeft size={14} /> {labels.back}
          </Link>
          <div className="flex items-center gap-3">
            <span className="label-caps text-sand-500 text-[0.6rem]">{REPORT_NUMBER}</span>
            <button onClick={handleDownload} disabled={downloading} className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-60">
              {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              {downloading ? labels.downloading : labels.download}
            </button>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto my-8 print:my-0 print:max-w-none shadow-2xl print:shadow-none">
        {/* COVER */}
        <div className="bg-atlantic-900 min-h-[900px] print:min-h-screen flex flex-col justify-between p-16 print:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, hsl(38,62%,52%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(155,45%,30%) 0%, transparent 40%)' }} />
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-16">
              <div>
                <span className="label-caps text-accent text-[0.6rem] tracking-widest block mb-1">SENEGAL CAPITAL</span>
                <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
              </div>
              <div className="text-right">
                <p className="label-caps text-sand-500 text-[0.6rem]">Report No.</p>
                <p className="font-mono text-sand-300 text-sm">{REPORT_NUMBER}</p>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-accent via-accent/40 to-transparent mb-12 w-48" />
            <div className="mb-4">
              <span className="label-caps text-accent text-[0.65rem]">Strategic Research Report</span>
              <span className="label-caps text-sand-500 text-[0.6rem] ml-4">Real World Assets · West Africa</span>
            </div>
            <h1 className="font-serif text-sand-50 text-4xl font-bold leading-tight mb-6 max-w-xl">
              Real World Asset Tokenization
              <span className="block text-sand-300 font-normal text-2xl mt-3">
                Opportunities for Sovereign Development in Senegal & ECOWAS
              </span>
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed max-w-lg">
              A comprehensive analysis of how tokenized real-world assets can serve as instruments for financial independence, community wealth creation, and a new trajectory for sustainable development across West Africa.
            </p>
          </div>
          <div className="relative z-10">
            <div className="h-px bg-sand-200/15 mb-8" />
            <div className="grid grid-cols-3 gap-8">
              {[
                { label: 'Publication Date', value: REPORT_DATE },
                { label: 'Classification', value: 'Strategic — Open Distribution' },
                { label: 'Prepared by', value: 'SCI Research Team' },
              ].map(m => (
                <div key={m.label}>
                  <p className="label-caps text-sand-600 text-[0.58rem] mb-1">{m.label}</p>
                  <p className="text-sand-300 text-xs">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2">
              <Shield size={12} className="text-accent/60" />
              <p className="text-[0.65rem] text-sand-600">This document is prepared for informational and analytical purposes only.</p>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="bg-white print:bg-white">
          <div className="bg-muted/50 border-b border-border px-16 print:px-12 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-1 bg-accent rounded-full" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Senegal Capital Intelligence · {REPORT_NUMBER}</span>
            </div>
            <span className="label-caps text-muted-foreground text-[0.6rem]">{REPORT_DATE}</span>
          </div>

          <div className="px-16 print:px-12 py-12 space-y-12">

            {/* 01 - Executive Summary */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">01 — Executive Summary</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">The RWA Opportunity for Senegal</h2>
              <p className="body-editorial text-muted-foreground mb-4">
                Real World Asset (RWA) tokenization represents a paradigm shift in how developing economies can mobilize capital, democratize investment, and assert sovereign control over their natural resources. For Senegal — with its $30B+ GDP, rapidly developing hydrocarbon sector, expanding digital infrastructure, and strategic position as ECOWAS financial hub — this technology offers a unique opportunity to leapfrog legacy financial systems.
              </p>
              <p className="body-editorial text-muted-foreground mb-4">
                The tokenization of physical assets — infrastructure, real estate, mining concessions, agricultural commodities — into blockchain-based digital securities creates new pathways for fractional ownership, enhanced liquidity, and transparent value distribution. These mechanisms directly address the capital formation challenges that have historically constrained African sovereign development.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: 'Addressable Market', value: '$16T+', desc: 'Global RWA tokenization market projected by 2030 (Boston Consulting Group)' },
                  { label: 'Africa Infrastructure Gap', value: '$108B/yr', desc: 'Annual infrastructure investment deficit across the continent (AfDB)' },
                  { label: 'Senegal Digital Readiness', value: 'Top 5', desc: 'Among ECOWAS nations in mobile money penetration and fintech adoption' },
                ].map(stat => (
                  <div key={stat.label} className="data-callout">
                    <span className="label-caps text-muted-foreground text-[0.6rem] block mb-1">{stat.label}</span>
                    <div className="font-serif text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.desc}</div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* 02 - Financial Independence */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">02 — Financial Independence Through Tokenization</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">Sovereign Capital Formation</h2>
              <p className="body-editorial text-muted-foreground mb-4">
                Traditional project finance in West Africa relies heavily on DFI lending, commercial bank syndication, and foreign equity — creating dependency on external capital providers who dictate terms, timelines, and conditions. RWA tokenization fundamentally disrupts this model by enabling sovereign-controlled digital capital markets.
              </p>
              <div className="bg-muted/30 border border-border rounded-lg p-6 my-6">
                <h3 className="font-serif text-foreground font-semibold text-lg mb-4">Key Mechanisms</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Sovereign Token Issuance', desc: 'Governments can issue tokenized bonds and infrastructure securities directly, bypassing international intermediaries and retaining sovereignty over financing terms.' },
                    { title: 'Diaspora Capital Mobilization', desc: 'Tokenized assets enable the Senegalese diaspora (remittances: $2.7B annually) to invest directly in national infrastructure projects with fractional ownership starting from $10.' },
                    { title: 'Local Institutional Participation', desc: 'Pension funds (IPRES), insurance companies, and regional banks can access diversified asset pools through regulated tokenized vehicles, keeping capital within the CFA zone.' },
                    { title: 'Revenue-Sharing Smart Contracts', desc: 'Automated distribution of project revenues to local communities, eliminating opaque intermediaries and ensuring equitable benefit sharing from natural resource extraction.' },
                  ].map(item => (
                    <div key={item.title} className="flex gap-3">
                      <div className="w-1 bg-accent rounded-full shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 03 - Sector Analysis */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">03 — Sector-by-Sector RWA Opportunity Analysis</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-6">Tokenizable Asset Classes in Senegal</h2>

              {[
                {
                  sector: 'Infrastructure & Energy',
                  opportunity: '$420M GTA LNG Phase II, Dakar-Bamako Railway, Port of Ndayane expansion',
                  tokenModel: 'Infrastructure Revenue Tokens — fractional ownership of toll roads, port fees, energy generation revenue',
                  impact: 'Projected to unlock $2-5B in previously inaccessible domestic and diaspora capital for sovereign infrastructure projects.',
                  regulatory: 'BCEAO digital asset framework under development; APIX sandbox for tokenized securities available Q3 2026',
                },
                {
                  sector: 'Mining & Commodities',
                  opportunity: 'Gold (Sabodala-Massawa), phosphates (ICS/SSPT), zircon and titanium deposits',
                  tokenModel: 'Commodity-Backed Tokens — digital securities backed by verified mineral reserves with transparent revenue sharing',
                  impact: 'Enables community ownership of mineral wealth; estimated 15-25% increase in local value capture from mining operations.',
                  regulatory: 'Ministry of Mines exploring digital certification framework; ESG compliance tokens for responsible mining verification',
                },
                {
                  sector: 'Real Estate & Tourism',
                  opportunity: 'Diamniadio Smart City ($2B development), Saly-Mbour tourism corridor, commercial property in Dakar Plateau',
                  tokenModel: 'Real Estate Investment Tokens — fractional ownership with automated rental yield distribution',
                  impact: 'Opens premium real estate investment to retail investors ($100 minimum); projected to increase real estate market liquidity by 30-40%.',
                  regulatory: 'Compatible with existing OHADA business law framework; REIT-equivalent token structures under legal review',
                },
                {
                  sector: 'Agriculture & Value Chains',
                  opportunity: 'Groundnut exports ($400M/yr), cashew processing, horticulture supply chains, fishing cooperatives',
                  tokenModel: 'Agricultural Yield Tokens — harvest-backed securities with seasonal revenue distribution and weather-indexed insurance',
                  impact: 'Connects 60% rural population to formal capital markets; reduces post-harvest loss financing gap by providing working capital.',
                  regulatory: 'Pilot programs with SAED and agricultural cooperatives; integration with PAPSS for cross-border agricultural trade settlement',
                },
              ].map((sector, i) => (
                <div key={sector.sector} className={`${i > 0 ? 'mt-8 pt-8 border-t border-border' : ''}`}>
                  <h3 className="font-serif text-foreground text-xl font-bold mb-4">{sector.sector}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <p className="label-caps text-primary text-[0.6rem] mb-1">Key Assets</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.opportunity}</p>
                      </div>
                      <div>
                        <p className="label-caps text-secondary text-[0.6rem] mb-1">Tokenization Model</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.tokenModel}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="label-caps text-accent text-[0.6rem] mb-1">Projected Impact</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sector.impact}</p>
                      </div>
                      <div>
                        <p className="label-caps text-muted-foreground text-[0.6rem] mb-1">Regulatory Status</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{sector.regulatory}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <div className="section-divider" />

            {/* 04 - Shared Opportunities */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">04 — Democratizing Investment: Shared Opportunities</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">From Exclusion to Participation</h2>
              <p className="body-editorial text-muted-foreground mb-6">
                Traditional capital markets in West Africa serve a narrow segment of institutional investors. RWA tokenization fundamentally changes who can invest, how they invest, and how returns are distributed — creating a more equitable development model.
              </p>
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">Dimension</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">Traditional Model</th>
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">Tokenized Model</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { dim: 'Minimum Investment', trad: '$100,000+', token: '$10-100' },
                      { dim: 'Settlement Time', trad: 'T+3 to T+30 days', token: 'T+0 (instant)' },
                      { dim: 'Access', trad: 'Institutional investors only', token: 'Anyone with mobile phone' },
                      { dim: 'Liquidity', trad: 'Illiquid, lock-up periods', token: '24/7 secondary market' },
                      { dim: 'Transparency', trad: 'Quarterly reports', token: 'Real-time on-chain' },
                      { dim: 'Revenue Distribution', trad: 'Manual, opaque', token: 'Automated smart contracts' },
                      { dim: 'Cross-border Investment', trad: 'Complex FX, intermediaries', token: 'Seamless via PAPSS/stablecoins' },
                    ].map((row, i) => (
                      <tr key={row.dim} className={`border-t border-border ${i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                        <td className="px-4 py-3 text-foreground font-medium text-[0.8rem]">{row.dim}</td>
                        <td className="px-4 py-3 text-muted-foreground text-[0.8rem]">{row.trad}</td>
                        <td className="px-4 py-3 text-foreground font-medium text-[0.8rem]">{row.token}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="section-divider" />

            {/* 05 - New Development Trajectory */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">05 — A New Development Trajectory</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">Leapfrogging Legacy Financial Systems</h2>
              <p className="body-editorial text-muted-foreground mb-4">
                Just as M-Pesa enabled East Africa to leapfrog traditional banking, RWA tokenization positions Senegal to leapfrog legacy capital markets. The convergence of BCEAO's e-CFA digital currency initiative, the Pan-African Payment and Settlement System (PAPSS), and growing institutional appetite for digital securities creates a unique window.
              </p>
              <p className="body-editorial text-muted-foreground mb-6">
                Senegal's "Plan Sénégal Émergent" (PSE 2035) explicitly targets digital transformation as a development accelerator. RWA tokenization aligns perfectly with PSE priorities: infrastructure financing, private sector development, financial inclusion, and regional economic integration.
              </p>

              <div className="bg-atlantic-900 rounded-lg p-8 my-6">
                <h3 className="font-serif text-sand-50 text-lg font-bold mb-6">Implementation Roadmap</h3>
                <div className="space-y-6">
                  {[
                    { phase: 'Phase 1 (2026)', title: 'Regulatory Foundation', items: ['BCEAO digital asset framework finalization', 'APIX tokenization sandbox launch', 'First sovereign infrastructure token pilot ($50M)'] },
                    { phase: 'Phase 2 (2027)', title: 'Market Development', items: ['Regional digital securities exchange launch', 'Diaspora investment platform operational', 'Mining & commodity token issuance ($200M+)'] },
                    { phase: 'Phase 3 (2028-2030)', title: 'Scale & Integration', items: ['ECOWAS-wide cross-border token settlement via PAPSS', 'Real estate and agricultural token markets mature', 'Projected $5B+ tokenized assets under management'] },
                  ].map(phase => (
                    <div key={phase.phase} className="flex gap-4">
                      <div className="shrink-0 w-28">
                        <span className="label-caps text-accent text-[0.65rem]">{phase.phase}</span>
                        <p className="text-sand-200 text-xs font-semibold mt-0.5">{phase.title}</p>
                      </div>
                      <div className="flex-1 border-l border-accent/30 pl-4">
                        <ul className="space-y-1.5">
                          {phase.items.map(item => (
                            <li key={item} className="text-sand-300 text-xs flex gap-2">
                              <span className="text-accent mt-0.5">•</span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* 06 - Institutional Alignment */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">06 — Institutional & Regulatory Alignment</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">Sovereign & Multilateral Framework</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'BCEAO', role: 'Central bank driving e-CFA digital currency and digital asset regulatory framework for WAEMU zone', type: 'Sovereign' },
                  { name: 'APIX', role: 'Investment promotion agency operating tokenization sandbox and digital finance innovation hub', type: 'Regulatory' },
                  { name: 'AfDB', role: 'Multilateral partner for DFI co-financing of tokenized infrastructure securities', type: 'DFI' },
                  { name: 'PAPSS', role: 'Pan-African payment system enabling cross-border settlement of tokenized assets across 54 African countries', type: 'Infrastructure' },
                  { name: 'PETROSEN', role: 'Sovereign energy company exploring tokenized participation in GTA LNG and Sangomar oil field projects', type: 'Sovereign' },
                  { name: 'BRVM', role: 'Regional stock exchange exploring hybrid traditional-digital securities listing framework', type: 'Market' },
                ].map(inst => (
                  <div key={inst.name} className="flex gap-3 p-4 bg-card border border-border rounded">
                    <div className={`w-1 self-stretch rounded-full shrink-0 ${
                      inst.type === 'Sovereign' ? 'bg-accent' :
                      inst.type === 'DFI' ? 'bg-primary' :
                      inst.type === 'Regulatory' ? 'bg-secondary' :
                      inst.type === 'Infrastructure' ? 'bg-emerald-500' : 'bg-muted-foreground'
                    }`} />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-semibold text-foreground text-[0.85rem]">{inst.name}</p>
                        <span className="label-caps text-[0.55rem] text-muted-foreground">{inst.type}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{inst.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* Footnotes */}
            <section className="pt-4">
              <div className="border-t border-border pt-6">
                <p className="label-caps text-muted-foreground text-[0.6rem] mb-4">Footnotes & Disclaimers</p>
                <div className="space-y-2 text-[0.7rem] text-muted-foreground leading-relaxed">
                  <p><sup>1</sup> Market projections are based on Boston Consulting Group, World Economic Forum, and AfDB published research. Actual outcomes may differ materially.</p>
                  <p><sup>2</sup> Regulatory frameworks referenced are in development. Timelines are indicative and subject to sovereign decision-making processes.</p>
                  <p><sup>3</sup> This document is prepared for informational and analytical purposes only. It does not constitute investment advice or a solicitation to invest in any security or financial instrument.</p>
                  <p><sup>4</sup> Data sourced from World Bank, IMF, AfDB, BCEAO, APIX, and PETROSEN public disclosures as of February 2026.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <p className="label-caps text-muted-foreground text-[0.58rem]">Senegal Capital Intelligence</p>
                    <p className="text-xs text-muted-foreground">Strategic Research · {REPORT_DATE}</p>
                  </div>
                  <p className="font-mono text-muted-foreground text-[0.65rem]">{REPORT_NUMBER}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <style>{`@media print { body { display: none !important; } }`}</style>
    </div>
  );
};

export default RWAPdf;
