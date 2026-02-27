import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Shield, ExternalLink, Loader2 } from 'lucide-react';
import { downloadPdfFromElement } from '@/lib/pdf-utils';

const REPORT_DATE = 'February 2026';
const REPORT_NUMBER = 'SCI-RPT-2026-001';

const PremiumReport = () => {
  const printRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!printRef.current || downloading) return;
    setDownloading(true);
    try {
      await downloadPdfFromElement(printRef.current, 'SCI-Premium-Report-2026.pdf');
    } catch (err) { console.error('PDF download failed:', err); }
    finally { setDownloading(false); }
  };

  return (
    <div className="min-h-screen bg-muted/60 pt-16">
      {/* Print toolbar — hidden when printing */}
      <div className="print:hidden bg-atlantic-900 border-b border-sand-200/10 py-3">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link
            to="/deal-flow"
            className="inline-flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Deal Flow
          </Link>
          <div className="flex items-center gap-3">
            <span className="label-caps text-sand-500 text-[0.6rem]">{REPORT_NUMBER}</span>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-60"
            >
              {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              {downloading ? 'Generating…' : 'Download PDF'}
            </button>
          </div>
        </div>
      </div>

      {/* Report Document */}
      <div ref={printRef} className="max-w-4xl mx-auto my-8 print:my-0 print:max-w-none shadow-2xl print:shadow-none">

        {/* ===== COVER PAGE ===== */}
        <div className="bg-atlantic-900 min-h-[1056px] print:min-h-screen flex flex-col justify-between p-16 print:p-12 relative overflow-hidden">
          {/* Background texture */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, hsl(38,62%,52%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(155,45%,30%) 0%, transparent 40%)' }} />

          {/* Top */}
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
              <span className="label-caps text-accent text-[0.65rem]">Institutional Research Report</span>
            </div>
            <h1 className="font-serif text-sand-50 text-4xl font-bold leading-tight mb-6 max-w-xl">
              Greater Tortue LNG Export Facility
              <span className="block text-sand-300 font-normal text-2xl mt-3">
                Phase II Project Finance Analysis
              </span>
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed max-w-lg">
              Comprehensive institutional analysis of the Phase II financing structure for the Greater Tortue Ahmeyim LNG project, incorporating DFI debt architecture, commercial tranche sizing, export credit agency alignment, and blended finance integration.
            </p>
          </div>

          {/* Bottom Cover Meta */}
          <div className="relative z-10">
            <div className="h-px bg-sand-200/15 mb-8" />
            <div className="grid grid-cols-3 gap-8">
              {[
                { label: 'Publication Date', value: REPORT_DATE },
                { label: 'Classification', value: 'Institutional — Restricted' },
                { label: 'Prepared by', value: 'Senegal Capital Intelligence Research Team' },
              ].map(m => (
                <div key={m.label}>
                  <p className="label-caps text-sand-600 text-[0.58rem] mb-1">{m.label}</p>
                  <p className="text-sand-300 text-xs">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2">
              <Shield size={12} className="text-accent/60" />
              <p className="text-[0.65rem] text-sand-600 leading-relaxed">
                This document is prepared for institutional recipients only. Not for public distribution. Does not constitute investment advice or a solicitation to invest.
              </p>
            </div>
          </div>
        </div>

        {/* ===== REPORT BODY ===== */}
        <div className="bg-white print:bg-white">
          {/* ---- SECTION HEADER ---- */}
          <div className="bg-muted/50 border-b border-border px-16 print:px-12 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-1 bg-accent rounded-full" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Senegal Capital Intelligence · {REPORT_NUMBER}</span>
            </div>
            <span className="label-caps text-muted-foreground text-[0.6rem]">{REPORT_DATE}</span>
          </div>

          <div className="px-16 print:px-12 py-12 space-y-12">

            {/* EXECUTIVE SUMMARY */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">01 — Executive Summary</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">
                Investment Thesis & Key Findings
              </h2>
              <p className="body-editorial text-muted-foreground mb-4">
                The Greater Tortue Ahmeyim (GTA) LNG project represents one of West Africa's most significant hydrocarbon development milestones — a cross-border deepwater liquefied natural gas facility straddling the Senegal–Mauritania maritime boundary, structured under a unitization agreement between the two sovereign governments and co-developed by BP (operator), Kosmos Energy, PETROSEN, and SMH.
              </p>
              <p className="body-editorial text-muted-foreground mb-4">
                Phase I (2.5 MTPA capacity) achieved Final Investment Decision in December 2018 with first LNG cargo delivered in January 2024. Phase II financing — analyzed herein — targets an additional 2.5 MTPA increment, requiring $1.2 billion in incremental project finance capital alongside a significant expansion of the FLNG vessel and subsea infrastructure.
              </p>

              {/* Key Findings Callout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: 'Phase II Capital Required', value: '$1.2B', desc: 'Blended structure across DFI, commercial, and ECA tranches' },
                  { label: 'Target IRR', value: '9–12%', desc: 'Risk-adjusted return for senior debt and equity investors' },
                  { label: 'Projected Close', value: 'Q3 2025', desc: 'Subject to regulatory approvals and ECA confirmation' },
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

            {/* FINANCIAL TABLES */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">02 — Financial Structure</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">
                Capital Stack & Financing Architecture
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                The proposed Phase II capital structure replicates the proven DFI-led blended finance architecture from Phase I, with modifications to accommodate higher commercial bank appetite following Phase I operational validation.
              </p>

              {/* Financial Table */}
              <div className="overflow-x-auto rounded border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="text-left px-4 py-3 font-semibold text-[0.8rem]">Tranche</th>
                      <th className="text-right px-4 py-3 font-semibold text-[0.8rem]">Amount</th>
                      <th className="text-right px-4 py-3 font-semibold text-[0.8rem]">% of Stack</th>
                      <th className="text-right px-4 py-3 font-semibold text-[0.8rem]">Tenor</th>
                      <th className="text-right px-4 py-3 font-semibold text-[0.8rem]">Pricing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { tranche: 'AfDB Senior Debt', amount: '$300M', pct: '25%', tenor: '18yr', pricing: 'SOFR + 185bps', highlight: false },
                      { tranche: 'IFC / World Bank', amount: '$240M', pct: '20%', tenor: '15yr', pricing: 'SOFR + 175bps', highlight: false },
                      { tranche: 'Commercial Bank Syndicate', amount: '$360M', pct: '30%', tenor: '12yr', pricing: 'SOFR + 230bps', highlight: false },
                      { tranche: 'ECA (UK Export Finance)', amount: '$180M', pct: '15%', tenor: '14yr', pricing: 'Guaranteed rate', highlight: false },
                      { tranche: 'Equity / Sponsor Contribution', amount: '$120M', pct: '10%', tenor: 'N/A', pricing: 'Target 18–22% ROE', highlight: true },
                      { tranche: 'Total', amount: '$1,200M', pct: '100%', tenor: '—', pricing: 'Blended cost ~7.8%', highlight: false },
                    ].map((row, i) => (
                      <tr key={row.tranche} className={`border-t border-border ${
                        row.highlight ? 'bg-accent/5 font-semibold' : i % 2 === 0 ? 'bg-background' : 'bg-muted/30'
                      }`}>
                        <td className="px-4 py-3 text-foreground text-[0.8rem]">{row.tranche}</td>
                        <td className="px-4 py-3 text-right text-foreground font-mono text-[0.8rem]">{row.amount}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground text-[0.8rem]">{row.pct}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground text-[0.8rem]">{row.tenor}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground text-[0.8rem]">{row.pricing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* IRR sensitivity */}
              <div className="mt-6">
                <p className="label-caps text-muted-foreground text-[0.65rem] mb-3">Table 2 — IRR Sensitivity Analysis (Base Case)</p>
                <div className="overflow-x-auto rounded border border-border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-left px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground">Scenario</th>
                        <th className="text-right px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground">Gas Price</th>
                        <th className="text-right px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground">Project IRR</th>
                        <th className="text-right px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground">Equity IRR</th>
                        <th className="text-right px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground">DSCR (min)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { scenario: 'Downside', gas: '$6/MMBtu', pirr: '8.2%', eirr: '14.1%', dscr: '1.21x' },
                        { scenario: 'Base Case', gas: '$9/MMBtu', pirr: '10.6%', eirr: '18.3%', dscr: '1.48x' },
                        { scenario: 'Upside', gas: '$13/MMBtu', pirr: '12.9%', eirr: '22.7%', dscr: '1.79x' },
                      ].map((row, i) => (
                        <tr key={row.scenario} className={`border-t border-border ${i === 1 ? 'bg-primary/5 font-medium' : ''}`}>
                          <td className="px-4 py-2.5 text-foreground text-[0.8rem]">{row.scenario}</td>
                          <td className="px-4 py-2.5 text-right text-muted-foreground font-mono text-[0.8rem]">{row.gas}</td>
                          <td className="px-4 py-2.5 text-right text-foreground font-mono text-[0.8rem]">{row.pirr}</td>
                          <td className="px-4 py-2.5 text-right text-foreground font-mono text-[0.8rem]">{row.eirr}</td>
                          <td className="px-4 py-2.5 text-right text-muted-foreground font-mono text-[0.8rem]">{row.dscr}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <div className="section-divider" />

            {/* RISK MATRIX */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">03 — Risk Assessment</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">
                Key Risk Factors & Mitigants
              </h2>
              <div className="space-y-3">
                {[
                  { risk: 'Gas price volatility', severity: 'Medium', mitigant: 'Long-term offtake agreements with European utility buyers; price floor mechanisms embedded in Phase II SPA structure.' },
                  { risk: 'Construction / completion risk', severity: 'Low', mitigant: 'Phase I FLNG operational confirmation reduces engineering uncertainty. BP retains operatorship with proven contractor base.' },
                  { risk: 'Sovereign / political risk', severity: 'Low', mitigant: 'Senegal–Mauritania bilateral treaty framework; MIGA political risk insurance under negotiation; strong BCEAO institutional backing.' },
                  { risk: 'FX / currency risk', severity: 'Medium', mitigant: 'USD-denominated revenue and debt service. CFA franc exposure limited to local operating costs (~12% of total opex).' },
                  { risk: 'Regulatory / permit risk', severity: 'Low', mitigant: 'All primary environmental and operational permits secured at Phase I. Phase II regulatory pathway pre-cleared with CRSE and PETROSEN.' },
                ].map(r => (
                  <div key={r.risk} className="grid grid-cols-12 gap-4 border border-border rounded p-4 bg-card">
                    <div className="col-span-4">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">Risk Factor</p>
                      <p className="text-sm font-medium text-foreground">{r.risk}</p>
                    </div>
                    <div className="col-span-2 flex flex-col items-start">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">Severity</p>
                      <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${
                        r.severity === 'Low' ? 'bg-secondary/15 text-secondary' :
                        r.severity === 'Medium' ? 'bg-accent/15 text-accent' :
                        'bg-red-100 text-red-600'
                      }`}>{r.severity}</span>
                    </div>
                    <div className="col-span-6">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">Key Mitigant</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{r.mitigant}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* INSTITUTIONAL ALIGNMENT */}
            <section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">04 — Institutional Alignment</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">
                Sovereign & Multilateral Framework
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'PETROSEN', role: 'Senegalese national oil company — equity co-investor and sovereign anchor', type: 'Sovereign' },
                  { name: 'SMH', role: 'Mauritanian sovereign hydrocarbon company — bilateral project partner', type: 'Sovereign' },
                  { name: 'AfDB', role: 'Senior debt anchor; 25% of project finance stack; political risk comfort', type: 'DFI' },
                  { name: 'IFC / World Bank', role: 'Co-senior lender; MIGA political risk insurance in negotiation', type: 'DFI' },
                  { name: 'UK Export Finance', role: 'ECA guarantee supporting BP supply chain and UK equipment contractors', type: 'ECA' },
                  { name: 'BP (Operator)', role: 'Project operator; largest commercial equity holder; proven LNG track record', type: 'Commercial' },
                ].map(inst => (
                  <div key={inst.name} className="flex gap-3 p-4 bg-card border border-border rounded">
                    <div className={`w-1 self-stretch rounded-full shrink-0 ${
                      inst.type === 'Sovereign' ? 'bg-accent' :
                      inst.type === 'DFI' ? 'bg-primary' :
                      inst.type === 'ECA' ? 'bg-secondary' : 'bg-muted-foreground'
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

            {/* FOOTNOTES */}
            <section className="pt-4">
              <div className="border-t border-border pt-6">
                <p className="label-caps text-muted-foreground text-[0.6rem] mb-4">Footnotes & Disclaimers</p>
                <div className="space-y-2 text-[0.7rem] text-muted-foreground leading-relaxed">
                  <p><sup>1</sup> All financial projections are based on publicly available data, industry benchmarks, and institutional analytical models. Actual outcomes may differ materially.</p>
                  <p><sup>2</sup> IRR estimates reflect unlevered project returns at the base case gas price assumption. Equity IRR includes project-level leverage as described in the capital stack section.</p>
                  <p><sup>3</sup> Regulatory alignment references are analytical and do not represent legal advice or confirmed regulatory positions of any authority.</p>
                  <p><sup>4</sup> This document has been prepared by Senegal Capital Intelligence for informational and analytical purposes only. It does not constitute a solicitation, offer, or recommendation to buy, sell, or invest in any security or financial instrument. Recipients should conduct independent due diligence and seek appropriate professional advice before making any investment decision.</p>
                  <p><sup>5</sup> All data sourced from publicly available reports (World Bank, AfDB, PETROSEN public disclosures, BP investor presentations) as of February 2026.</p>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <p className="label-caps text-muted-foreground text-[0.58rem]">Senegal Capital Intelligence</p>
                    <p className="text-xs text-muted-foreground">Sovereign-Grade Investment Research · {REPORT_DATE}</p>
                  </div>
                  <p className="font-mono text-muted-foreground text-[0.65rem]">{REPORT_NUMBER} · Page 1 of 1</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Print styles injected via style tag */}
      <style>{`
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .print\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default PremiumReport;
