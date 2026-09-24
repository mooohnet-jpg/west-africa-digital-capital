import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download, ArrowLeft, Shield, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/i18n/LanguageContext';
import { downloadPdfFromElement } from '@/lib/pdf-utils';
import { localizeDealContent, translateDealStage, translateDealStatus, translateSeverity } from '@/lib/deal-localization';

const REPORT_DATE = 'February 2026';

interface Deal {
  id: string;
  name: string;
  sector: string;
  country: string;
  stage: string;
  status: string;
  capital_requirement: string;
  target_return: string;
  timeline: string;
  tags: string[];
  summary: string;
  locked: boolean;
}

// Generate a pseudo-report number from deal id
const reportNumber = (id: string) => `SCI-RPT-2026-${id.slice(0, 6).toUpperCase()}`;

const DealReport = () => {
  const { dealId } = useParams<{ dealId: string }>();
  const { language } = useLanguage();
  const lang = language;
  const pick = <T,>(m: { en: T; fr: T; zh: T; it: T; wo: T }): T => m[lang] ?? m.en;
  const contentRef = useRef<HTMLDivElement>(null);
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!contentRef.current || downloading) return;
    setDownloading(true);
    try {
      await downloadPdfFromElement(
        contentRef.current,
        `SCI-Report-${deal?.name?.replace(/\s+/g, '-') || dealId}-${language.toUpperCase()}.pdf`,
      );
    } catch (err) { console.error('PDF failed:', err); }
    finally { setDownloading(false); }
  };

  useEffect(() => {
    if (!dealId) return;
    supabase.from('deals').select('*').eq('id', dealId).single().then(({ data, error }) => {
      if (error) setError('Deal not found or access denied.');
      else setDeal(data as Deal);
      setLoading(false);
    });
  }, [dealId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-muted/60 pt-16">
      <div className="w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
    </div>
  );

  if (error || !deal) return (
    <div className="min-h-screen flex items-center justify-center bg-muted/60 pt-16">
      <div className="text-center">
        <AlertCircle size={32} className="text-destructive mx-auto mb-4" />
        <p className="font-serif text-xl text-foreground mb-2">{pick({ en: 'Report Unavailable', fr: 'Rapport indisponible', zh: '报告不可用', it: 'Report non disponibile', wo: 'Rapoor bi amul' })}</p>
        <p className="text-muted-foreground text-sm mb-6">{error || pick({ en: 'The requested deal report could not be loaded.', fr: 'Le rapport demandé n’a pas pu être chargé.', zh: '无法加载所请求的项目报告。', it: 'Impossibile caricare il report richiesto.', wo: 'Rapoor bi nga laaj mënul a yeb.' })}</p>
        <Link to="/deal-flow" className="text-sm text-accent hover:text-accent-light transition-colors">{pick({ en: '← Return to Deal Flow', fr: '← Retour aux Transactions', zh: '← 返回交易流', it: '← Torna al Deal Flow', wo: '← Dellu ci Deal Flow' })}</Link>
      </div>
    </div>
  );

  const rptNum = reportNumber(deal.id);
  const localizedDeal = localizeDealContent(deal, language);
  const rlMap = {
    fr: {
        reportUnavailable: 'Rapport indisponible',
        loadError: 'Le rapport demandé n’a pas pu être chargé.',
        returnFlow: '← Retour aux Transactions',
        institutionalResearch: 'Rapport de Recherche Institutionnel',
        publicationDate: 'Date de Publication',
        classification: 'Classification',
        capitalSought: 'Capital Recherché',
        classificationValue: 'Institutionnel — Restreint',
        restrictedNote: 'Ce document est préparé uniquement pour les destinataires institutionnels. Ne pas redistribuer. Ne constitue pas un conseil en investissement.',
        section1: '01 — Résumé Exécutif',
        section1Title: 'Thèse d’Investissement & Résultats Clés',
        section2: '02 — Structure Financière',
        section2Title: 'Structure de Capital Indicative',
        section3: '03 — Évaluation des Risques',
        section3Title: 'Principaux Risques & Mesures d’Atténuation',
        section4: '04 — Alignement Institutionnel',
        section4Title: 'Cadre Souverain & Multilatéral',
        irrSensitivity: 'Sensibilité IRR — Analyse de Scénarios',
        footnotes: 'Notes & Avertissements',
        sovereignResearch: 'Recherche d’Investissement de Niveau Souverain',
      },
    zh: {
        reportUnavailable: '报告不可用',
        loadError: '无法加载所请求的项目报告。',
        returnFlow: '← 返回交易流',
        institutionalResearch: '机构研究报告',
        publicationDate: '发布日期',
        classification: '分类',
        capitalSought: '融资需求',
        classificationValue: '机构级 — 受限',
        restrictedNote: '本文件仅供机构接收方使用。不得公开分发。不构成任何投资建议。',
        section1: '01 — 执行摘要',
        section1Title: '投资逻辑与关键结论',
        section2: '02 — 融资结构',
        section2Title: '参考资本结构',
        section3: '03 — 风险评估',
        section3Title: '关键风险与缓释措施',
        section4: '04 — 机构协同',
        section4Title: '主权与多边框架',
        irrSensitivity: 'IRR敏感性——情景分析',
        footnotes: '脚注与免责声明',
        sovereignResearch: '主权级投资研究',
      },
    en: {
        reportUnavailable: 'Report Unavailable',
        loadError: 'The requested deal report could not be loaded.',
        returnFlow: '← Return to Deal Flow',
        institutionalResearch: 'Institutional Research Report',
        publicationDate: 'Publication Date',
        classification: 'Classification',
        capitalSought: 'Capital Sought',
        classificationValue: 'Institutional — Restricted',
        restrictedNote: 'This document is prepared for institutional recipients only. Not for public distribution. Does not constitute investment advice.',
        section1: '01 — Executive Summary',
        section1Title: 'Investment Thesis & Key Findings',
        section2: '02 — Financial Structure',
        section2Title: 'Indicative Capital Stack',
        section3: '03 — Risk Assessment',
        section3Title: 'Key Risk Factors & Mitigants',
        section4: '04 — Institutional Alignment',
        section4Title: 'Sovereign & Multilateral Framework',
        irrSensitivity: 'IRR Sensitivity — Scenario Analysis',
        footnotes: 'Footnotes & Disclaimers',
        sovereignResearch: 'Sovereign-Grade Investment Research',
      },
    it: {
        reportUnavailable: 'Report non disponibile',
        loadError: 'Impossibile caricare il report richiesto.',
        returnFlow: '← Torna al Deal Flow',
        institutionalResearch: 'Report di Ricerca Istituzionale',
        publicationDate: 'Data di Pubblicazione',
        classification: 'Classificazione',
        capitalSought: 'Capitale Richiesto',
        classificationValue: 'Istituzionale — Riservato',
        restrictedNote: 'Documento destinato esclusivamente a destinatari istituzionali. Non per distribuzione pubblica. Non costituisce consulenza in materia di investimenti.',
        section1: '01 — Sintesi Esecutiva',
        section1Title: 'Tesi di Investimento e Risultati Chiave',
        section2: '02 — Struttura Finanziaria',
        section2Title: 'Struttura del Capitale Indicativa',
        section3: '03 — Valutazione dei Rischi',
        section3Title: 'Principali Fattori di Rischio e Mitiganti',
        section4: '04 — Allineamento Istituzionale',
        section4Title: 'Quadro Sovrano e Multilaterale',
        irrSensitivity: 'Sensibilità IRR — Analisi di Scenario',
        footnotes: 'Note e Avvertenze',
        sovereignResearch: 'Ricerca di Investimento di Livello Sovrano',
      },
    wo: {
        reportUnavailable: 'Rapoor bi amul',
        loadError: 'Rapoor bi nga laaj mënul a yeb.',
        returnFlow: '← Dellu ci Deal Flow',
        institutionalResearch: 'Rapoor Gëstu Institisiyonel',
        publicationDate: 'Bés bi ñu ko Génne',
        classification: 'Klasifikaasiyoŋ',
        capitalSought: 'Koppar bi ñuy Seet',
        classificationValue: 'Institisiyonel — Tëral',
        restrictedNote: 'Kayit bii ay institisiyoŋ rekk lañu ko jagleel. Bul ko séddale. Du digle ci investisman.',
        section1: '01 — Tënk bu Njiit',
        section1Title: 'Xalaatu Investisman ak Li Ñu Gis',
        section2: '02 — Struktuuru Koppar',
        section2Title: 'Struktuuru Kapitaal bu Misaal',
        section3: '03 — Saytu Njàqare yi',
        section3Title: 'Njàqare yu Mag yi ak Pexe yi',
        section4: '04 — Méngoo Institisiyonel',
        section4Title: 'Kaadu Nguur ak Multilateral',
        irrSensitivity: 'Sensibilite IRR — Saytu Senaariyo yi',
        footnotes: 'Nottu ak Yéenekaay',
        sovereignResearch: 'Gëstu Investisman bu Tolluwaay Nguur',
      },
  };
  const rl = rlMap[lang] ?? rlMap.en;
  const reportDate = pick({ en: REPORT_DATE, fr: 'Février 2026', zh: '2026年2月', it: 'Febbraio 2026', wo: 'Féewiriye 2026' });

  // Derive analytical content from deal data
  const capitalStack = (() => {
    const total = deal.capital_requirement || 'N/A';
    const tr = pick({
      fr: { t1: 'AfDB / DFI Dette Senior', t2: 'Syndicat Bancaire Commercial', t3: 'Agence de Crédit Export (ECA)', t4: 'Finance Mixte / Garantie', t5: 'Capitaux Propres / Apport Sponsor', t6: 'Total' },
      zh: { t1: 'AfDB / DFI 优先债', t2: '商业银行银团', t3: '出口信贷机构 (ECA)', t4: '混合融资 / 担保安排', t5: '股权 / 发起人出资', t6: '合计' },
      en: { t1: 'AfDB / DFI Senior Debt', t2: 'Commercial Bank Syndicate', t3: 'Export Credit Agency (ECA)', t4: 'Blended Finance / Guarantee Facility', t5: 'Equity / Sponsor Contribution', t6: 'Total' },
      it: { t1: 'Debito Senior AfDB / DFI', t2: 'Sindacato di Banche Commerciali', t3: 'Agenzia di Credito all’Esportazione (ECA)', t4: 'Finanza Mista / Strumento di Garanzia', t5: 'Equity / Apporto dello Sponsor', t6: 'Totale' },
      wo: { t1: 'Bor Senior AfDB / DFI', t2: 'Mbooloo Banku Komersiyal', t3: 'Ajaas Kredi Eksport (ECA)', t4: 'Koppar bu Boole / Garanti', t5: 'Equity / Wàll Sponsor bi', t6: 'Lépp' },
    });
    return [
      { tranche: tr.t1, pct: '30%', tenor: '15–18yr', pricing: 'SOFR + 175–200bps' },
      { tranche: tr.t2, pct: '30%', tenor: '10–12yr', pricing: 'SOFR + 220–260bps' },
      { tranche: tr.t3, pct: '20%', tenor: '12–15yr', pricing: pick({ en: 'Guaranteed rate', fr: 'Taux garanti', zh: '担保利率', it: 'Tasso garantito', wo: 'Taux bu ñu garanti' }) },
      { tranche: tr.t4, pct: '10%', tenor: 'N/A', pricing: pick({ en: 'Concessional', fr: 'Concessionnel', zh: '优惠', it: 'Agevolato', wo: 'Bu yomb' }) },
      { tranche: tr.t5, pct: '10%', tenor: 'N/A', pricing: pick({ en: 'Target 18–22% ROE', fr: 'Cible 18–22% ROE', zh: '目标 18–22% ROE', it: 'Obiettivo 18–22% ROE', wo: 'Jubluwaay 18–22% ROE' }) },
      { tranche: tr.t6, pct: '100%', tenor: '—', pricing: `${tr.t6}: ${total}` },
    ];
  })();

  const irrScenarios = pick({
    fr: { down: 'Défavorable', base: 'Scénario Central', up: 'Favorable' },
    zh: { down: '下行', base: '基准情景', up: '上行' },
    en: { down: 'Downside', base: 'Base Case', up: 'Upside' },
    it: { down: 'Sfavorevole', base: 'Scenario Base', up: 'Favorevole' },
    wo: { down: 'Bu Wàññiku', base: 'Xaalis bu Doon', up: 'Bu Yokku' },
  });

  const irrTable = [
    { scenario: irrScenarios.down, pirr: `${parseFloat(deal.target_return) - 2 || 'N/A'}%`, eirr: 'Est. -3%', dscr: '1.18x' },
    { scenario: irrScenarios.base, pirr: deal.target_return, eirr: `Est. +6%`, dscr: '1.45x' },
    { scenario: irrScenarios.up, pirr: `${deal.target_return} +`, eirr: `Est. +10%`, dscr: '1.72x' },
  ];

  const riskLabels = pick({
    fr: { r1: 'Risque d\'exécution / achèvement', r2: 'Risque souverain / politique', r3: 'Risque de change', r4: 'Risque réglementaire / permis', r5: 'Risque de marché / offtake' },
    zh: { r1: '执行 / 完工风险', r2: '主权 / 政治风险', r3: '外汇 / 货币风险', r4: '监管 / 许可风险', r5: '市场 / 承购风险' },
    en: { r1: 'Execution / completion risk', r2: 'Sovereign / political risk', r3: 'FX / currency risk', r4: 'Regulatory / permit risk', r5: 'Market / offtake risk' },
    it: { r1: 'Rischio di esecuzione / completamento', r2: 'Rischio sovrano / politico', r3: 'Rischio di cambio / valutario', r4: 'Rischio regolamentare / autorizzativo', r5: 'Rischio di mercato / offtake' },
    wo: { r1: 'Njàqare ci def ak jeexal liggéey bi', r2: 'Njàqare nguur / politig', r3: 'Njàqare ci soppi koppar', r4: 'Njàqare ci yoon / sañ-sañ', r5: 'Njàqare ci marse / jënd' },
  });

  const riskMitigants = pick({
    fr: { m1: 'Sponsors expérimentés avec un historique dans des projets d\'infrastructure et de secteur comparables en CEDEAO.', m2: 'Le Sénégal maintient de solides indicateurs de gouvernance ; assurance risque politique MIGA disponible. Cadre de traité bilatéral actif.', m3: 'Revenus et service de la dette libellés en USD. Exposition au franc CFA limitée aux coûts d\'exploitation locaux.', m4: 'Engagement réglementaire principal via l\'APIX et le ministère sectoriel concerné. Mécanismes de sandbox disponibles.', m5: 'Structures d\'offtake et de concession à long terme en cours de développement. L\'implication des DFI apporte un confort au marché.' },
    zh: { m1: '经验丰富的项目发起人，在西非经共体基础设施和行业项目中有可比业绩记录。', m2: '塞内加尔保持良好的治理指标；MIGA政治风险保险可用。双边条约框架有效。', m3: '以美元计价的收入和偿债。CFA法郎敞口仅限于当地运营成本。', m4: '通过APIX和相关行业部委进行主要监管对接。沙盒机制可用。', m5: '长期承购和特许经营结构正在开发中。DFI参与为市场提供信心。' },
    en: { m1: 'Experienced project sponsors with track record in comparable ECOWAS infrastructure and sector projects.', m2: 'Senegal maintains strong governance indicators; MIGA political risk insurance available. Bilateral treaty framework active.', m3: 'USD-denominated revenue and debt service. CFA franc exposure limited to local operating costs.', m4: 'Primary regulatory engagement through APIX and relevant sectoral ministry. Sandbox mechanisms available.', m5: 'Long-term offtake and concession structures under development. DFI involvement provides market comfort.' },
    it: { m1: 'Sponsor di progetto esperti con track record in progetti infrastrutturali e settoriali comparabili nell’area ECOWAS.', m2: 'Il Senegal mantiene solidi indicatori di governance; disponibile l’assicurazione MIGA contro il rischio politico. Quadro di trattati bilaterali attivo.', m3: 'Ricavi e servizio del debito denominati in USD. Esposizione al franco CFA limitata ai costi operativi locali.', m4: 'Interlocuzione regolamentare principale tramite APIX e il ministero di settore competente. Meccanismi di sandbox disponibili.', m5: 'Strutture di offtake e concessione a lungo termine in fase di sviluppo. Il coinvolgimento delle DFI rafforza la fiducia del mercato.' },
    wo: { m1: 'Sponsor yu am xam-xam te def nañu ay porose infrastruktuur yu niroo ci gox CEDEAO.', m2: 'Senegaal am na njiitu réew mu dëggu; asiraas MIGA ci njàqare politig am na. Kaadu déggoo ñaari réew yi mu ngi dox.', m3: 'Njëg ak fey bor yi ci USD lañu. Franc CFA dafa dige ci njëgu liggéey ci biir réew mi rekk.', m4: 'Jokkoo ak yoon yi ci APIX ak ministeer bi ko yor. Sandbox am na.', m5: 'Struktuuru jënd ak konsesiyoŋ yu yàgg ñu ngi leen di tabax. Bokk gu DFI yi dafay dëgëral kóolute marse bi.' },
  });

  const risks = [
    { risk: riskLabels.r1, severity: 'Low' as const, mitigant: riskMitigants.m1 },
    { risk: riskLabels.r2, severity: 'Low' as const, mitigant: riskMitigants.m2 },
    { risk: riskLabels.r3, severity: 'Medium' as const, mitigant: riskMitigants.m3 },
    { risk: riskLabels.r4, severity: 'Low' as const, mitigant: riskMitigants.m4 },
    { risk: riskLabels.r5, severity: 'Medium' as const, mitigant: riskMitigants.m5 },
  ];

  const institutions = pick({ fr: [
    { name: 'PETROSEN / Gouvernement du Sénégal', role: 'Ancrage souverain et facilitateur de politique', type: 'Souverain' },
    { name: 'AfDB / IFC', role: 'Co-financement dette senior et confort risque politique', type: 'DFI' },
    { name: 'BOAD', role: 'Co-prêteur finance de développement régional', type: 'DFI' },
    { name: 'APIX', role: 'Facilitation des investissements et coordination des permis', type: 'Réglementaire' },
    { name: 'Banque Commerciale Chef de File TBD', role: 'Teneur de livre tranche commerciale', type: 'Commercial' },
  ], zh: [
    { name: 'PETROSEN / 塞内加尔政府', role: '主权锚点和政策推动者', type: '主权' },
    { name: 'AfDB / IFC', role: '优先债共融资和政治风险保障', type: 'DFI' },
    { name: 'BOAD', role: '区域发展金融共贷方', type: 'DFI' },
    { name: 'APIX', role: '投资促进和许可协调', type: '监管' },
    { name: '主承销商待定', role: '商业分层簿记管理人', type: '商业' },
  ], en: [
    { name: 'PETROSEN / Government of Senegal', role: 'Sovereign anchor and policy enabler', type: 'Sovereign' },
    { name: 'AfDB / IFC', role: 'Senior debt co-financing and political risk comfort', type: 'DFI' },
    { name: 'BOAD', role: 'Regional development finance co-lender', type: 'DFI' },
    { name: 'APIX', role: 'Investment facilitation and permit coordination', type: 'Regulatory' },
    { name: 'Lead Commercial Bank TBD', role: 'Commercial tranche bookrunner', type: 'Commercial' },
  ], it: [
    { name: 'PETROSEN / Governo del Senegal', role: 'Ancora sovrana e facilitatore delle politiche', type: 'Sovrano' },
    { name: 'AfDB / IFC', role: 'Co-finanziamento del debito senior e copertura del rischio politico', type: 'DFI' },
    { name: 'BOAD', role: 'Co-finanziatore regionale per lo sviluppo', type: 'DFI' },
    { name: 'APIX', role: 'Facilitazione degli investimenti e coordinamento delle autorizzazioni', type: 'Regolamentare' },
    { name: 'Banca Commerciale Capofila da definire', role: 'Bookrunner della tranche commerciale', type: 'Commerciale' },
  ], wo: [
    { name: 'PETROSEN / Nguuru Senegaal', role: 'Ankar nguur ak ki yombal politig yi', type: 'Nguur' },
    { name: 'AfDB / IFC', role: 'Bokk ci bor senior ak kaaraange ci njàqare politig', type: 'DFI' },
    { name: 'BOAD', role: 'Bokk ci abal koppar ngir yokkute gox bi', type: 'DFI' },
    { name: 'APIX', role: 'Yombal investisman ak boole sañ-sañ yi', type: 'Yoon' },
    { name: 'Banku Komersiyal bu Njiit (ñu ngi koy tann)', role: 'Bookrunner tranche komersiyal', type: 'Komersiyal' },
  ] });
  const instColor = (i: number) => ['bg-accent', 'bg-primary', 'bg-primary', 'bg-secondary', 'bg-muted-foreground'][i];

  const SEVERITY_STYLE = { Low: 'bg-secondary/15 text-secondary', Medium: 'bg-accent/15 text-accent', High: 'bg-red-100 text-red-600' };

  return (
    <div className="min-h-screen bg-muted/60 pt-16">
      {/* Print toolbar */}
      <div className="print:hidden bg-atlantic-900 border-b border-sand-200/10 py-3">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/deal-flow" className="inline-flex items-center gap-2 text-sand-200 hover:text-accent text-sm transition-colors">
            <ArrowLeft size={14} />
            {pick({ en: 'Back to Deal Flow', fr: 'Retour aux Transactions', zh: '返回交易流', it: 'Torna al Deal Flow', wo: 'Dellu ci Deal Flow' })}
          </Link>
          <div className="flex items-center gap-3">
            <span className="label-caps text-sand-500 text-[0.6rem]">{rptNum}</span>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-60"
            >
              {downloading ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              {downloading ? pick({ en: 'Generating…', fr: 'Génération…', zh: '生成中…', it: 'Generazione…', wo: 'Mu ngi koy defar…' }) : pick({ en: 'Download PDF', fr: 'Télécharger le PDF', zh: '下载PDF', it: 'Scarica PDF', wo: 'Yeb PDF bi' })}
            </button>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto my-8 print:my-0 print:max-w-none shadow-2xl print:shadow-none">

        {/* ===== COVER PAGE ===== */}
        <div data-pdf-section className="bg-atlantic-900 min-h-[700px] sm:min-h-[900px] print:min-h-screen flex flex-col justify-between p-6 sm:p-16 print:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, hsl(38,62%,52%) 0%, transparent 50%), radial-gradient(circle at 20% 80%, hsl(155,45%,30%) 0%, transparent 40%)' }} />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-16">
              <div>
                <span className="label-caps text-accent text-[0.6rem] tracking-widest block mb-1">SENEGAL CAPITAL</span>
                <span className="font-serif text-sand-50 text-2xl font-bold">Intelligence</span>
              </div>
              <div className="text-right">
                <p className="label-caps text-sand-500 text-[0.6rem]">{pick({ en: 'Report No.', fr: 'Rapport N°', zh: '报告编号', it: 'Report N.', wo: 'Rapoor No.' })}</p>
                <p className="font-mono text-sand-300 text-sm">{rptNum}</p>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-accent via-accent/40 to-transparent mb-12 w-48" />

            <div className="mb-4">
              <span className="label-caps text-accent text-[0.65rem]">{rl.institutionalResearch}</span>
              <span className="label-caps text-sand-500 text-[0.6rem] ml-4">{localizedDeal.sector} · {localizedDeal.country}</span>
            </div>
            <h1 className="font-serif text-sand-50 text-4xl font-bold leading-tight mb-6 max-w-xl">
              {localizedDeal.name}
            </h1>
            <p className="text-sand-400 text-sm leading-relaxed max-w-lg">{localizedDeal.summary}</p>

            {/* Stage & Tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              <span className="label-caps text-[0.6rem] text-accent border border-accent/40 px-2 py-1 rounded">{translateDealStage(deal.stage, language)}</span>
              <span className="label-caps text-[0.6rem] text-sand-200 border border-sand-200/30 px-2 py-1 rounded">{translateDealStatus(deal.status, language)}</span>
              {localizedDeal.tags.map(t => (
                <span key={t} className="label-caps text-[0.58rem] text-sand-200 border border-sand-200/30 px-2 py-1 rounded">{t}</span>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="h-px bg-sand-200/15 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
              {[
                  { label: rl.publicationDate, value: reportDate },
                  { label: rl.classification, value: rl.classificationValue },
                  { label: rl.capitalSought, value: deal.capital_requirement },
              ].map(m => (
                <div key={m.label}>
                  <p className="label-caps text-sand-600 text-[0.58rem] mb-1">{m.label}</p>
                  <p className="text-sand-300 text-xs">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2">
              <Shield size={12} className="text-accent/60" />
              <p className="text-[0.65rem] text-sand-600">{rl.restrictedNote}</p>
            </div>
          </div>
        </div>

        {/* ===== BODY ===== */}
        <div className="bg-white print:bg-white">
          <div data-pdf-section className="bg-muted/50 border-b border-border px-4 sm:px-16 print:px-12 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-4 w-1 bg-accent rounded-full" />
              <span className="label-caps text-muted-foreground text-[0.6rem]">Senegal Capital Intelligence · {rptNum}</span>
            </div>
            <span className="label-caps text-muted-foreground text-[0.6rem]">{reportDate}</span>
          </div>

          <div className="px-4 sm:px-16 print:px-12 py-12 space-y-12">

            {/* Executive Summary */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{rl.section1}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{rl.section1Title}</h2>
              <p className="body-editorial text-muted-foreground mb-4">{localizedDeal.summary}</p>
              <p className="body-editorial text-muted-foreground mb-6">
                {lang === 'it'
                  ? `Questa operazione rappresenta un’opportunità di investimento ad alta convinzione nel quadro di formazione del capitale del Senegal e dell’ECOWAS. Il settore ${localizedDeal.sector.toLowerCase()} è un tema di allocazione prioritario per il capitale istituzionale, grazie all’allineamento con il mandato sovrano, a una solida infrastruttura di co-finanziamento istituzionale e a un potenziale di impatto sullo sviluppo misurabile.`
                  : lang === 'wo'
                  ? `Deal bii ab lu am solo la ci investisman ci kaadu tabax kapitaal bu Senegaal ak CEDEAO. Sektoor ${localizedDeal.sector} mooy benn ci li kapitaal institisiyonel di jiital, ndax dafa méngoo ak yéenekaay nguur, am na infrastruktuur ko-financement bu dëgër, te njariñam ci yokkute réew mi mën nañu ko natt.`
                  : lang === 'fr'
                  ? `Cette transaction représente une opportunité d'investissement à haute conviction dans le cadre de formation de capital du Sénégal et de la CEDEAO. Le secteur ${localizedDeal.sector.toLowerCase()} constitue un thème d'allocation prioritaire pour le capital institutionnel.`
                  : lang === 'zh'
                  ? `该交易代表了塞内加尔和西非经共体资本形成框架中的高信念投资机会。${localizedDeal.sector}领域是机构资本配置的首要主题。`
                  : `This deal represents a high-conviction investment opportunity within the Senegal and ECOWAS capital formation framework. The ${localizedDeal.sector.toLowerCase()} sector is a primary allocation theme for institutional capital given sovereign mandate alignment, robust institutional co-financing infrastructure, and measurable developmental impact potential.`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { label: pick({ en: 'Capital Required', fr: 'Capital Requis', zh: '所需资本', it: 'Capitale Richiesto', wo: 'Koppar bi Soxla' }), value: deal.capital_requirement, desc: pick({ en: 'Total financing requirement across capital stack tranches', fr: 'Besoin total de financement sur l\'ensemble des tranches', zh: '各层级融资总需求', it: 'Fabbisogno finanziario totale su tutte le tranche', wo: 'Koppar bi lépp soxla ci tranche yépp' }) },
                  { label: pick({ en: 'Target Return', fr: 'Rendement Cible', zh: '目标回报', it: 'Rendimento Obiettivo', wo: 'Njariñ bi ñuy Jubluwaay' }), value: deal.target_return, desc: pick({ en: 'Risk-adjusted return target for senior and equity investors', fr: 'Rendement ajusté au risque pour investisseurs senior et equity', zh: '高级和股权投资者的风险调整回报目标', it: 'Rendimento corretto per il rischio per investitori senior ed equity', wo: 'Njariñ bu ñu natt ak njàqare ngir investisseer senior ak equity' }) },
                  { label: pick({ en: 'Projected Close', fr: 'Clôture Projetée', zh: '预计交割', it: 'Chiusura Prevista', wo: 'Jeexal bi ñu Xaar' }), value: deal.timeline, desc: pick({ en: 'Subject to regulatory approvals and institutional confirmation', fr: 'Sous réserve d\'approbations réglementaires', zh: '须经监管审批和机构确认', it: 'Soggetto ad approvazioni regolamentari e conferma istituzionale', wo: 'Dafa aju ci nangu yoon yi ak dëggal institisiyoŋ yi' }) },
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

            {/* Capital Stack */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{rl.section2}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{rl.section2Title}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {lang === 'it'
                  ? `La struttura del capitale proposta segue l’architettura standard di finanza mista guidata dalle DFI per le operazioni del settore ${localizedDeal.sector.toLowerCase()} nel contesto ECOWAS, con modifiche volte a ottimizzare il costo del capitale e massimizzare la platea di investitori istituzionali.`
                  : lang === 'wo'
                  ? `Struktuuru kapitaal bi ñu propose dafa topp arsitektuur koppar bu boole bu DFI yi jiite ngir deal yu sektoor ${localizedDeal.sector} ci gox CEDEAO, ak ay soppi ngir wàññi njëgu kapitaal te yokk investisseer institisiyonel yi.`
                  : lang === 'fr'
                  ? `La structure de capital proposée suit l'architecture standard de finance mixte pilotée par les DFI pour les transactions du secteur ${localizedDeal.sector.toLowerCase()} dans le contexte CEDEAO, avec des ajustements pour optimiser le coût du capital et maximiser la portée des investisseurs institutionnels.`
                  : lang === 'zh'
                  ? `拟议的资本结构遵循DFI主导的混合融资架构标准，适用于西非经共体背景下的${localizedDeal.sector}交易，并进行了优化以降低资本成本并最大化机构投资者覆盖。`
                  : `The proposed capital structure follows the DFI-led blended finance architecture standard for ${localizedDeal.sector.toLowerCase()} deals in the ECOWAS context, with modifications to optimize cost of capital and maximize institutional investor reach.`}
              </p>
              <div className="overflow-x-auto rounded border border-border -mx-2 sm:mx-0">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      {pick({ en: ['Tranche', 'Share', 'Tenor', 'Indicative Pricing'], fr: ['Tranche', 'Part', 'Durée', 'Tarification Indicative'], zh: ['层级', '份额', '期限', '参考定价'], it: ['Tranche', 'Quota', 'Durata', 'Pricing Indicativo'], wo: ['Tranche', 'Wàll', 'Diir', 'Njëg bu Misaal'] }).map((h, idx) => (
                        <th key={h} className={`${idx === 0 ? 'text-left' : 'text-right'} px-4 py-3 font-semibold text-[0.8rem]`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {capitalStack.map((row, i) => (
                      <tr key={row.tranche} className={`border-t border-border ${i === capitalStack.length - 1 ? 'font-semibold' : i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                        <td className="px-4 py-3 text-foreground text-[0.8rem]">{row.tranche}</td>
                        <td className="px-4 py-3 text-right text-foreground font-mono text-[0.8rem]">{row.pct}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground text-[0.8rem]">{row.tenor}</td>
                        <td className="px-4 py-3 text-right text-muted-foreground text-[0.8rem]">{row.pricing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* IRR Table */}
              <div className="mt-6">
                <p className="label-caps text-muted-foreground text-[0.65rem] mb-3">{rl.irrSensitivity}</p>
                <div className="overflow-x-auto rounded border border-border -mx-2 sm:mx-0">
                  <table className="w-full text-sm min-w-[400px]">
                    <thead>
                      <tr className="bg-muted/50">
                        {pick({ en: ['Scenario', 'Project IRR', 'Equity IRR Premium', 'DSCR (min)'], fr: ['Scénario', 'IRR Projet', 'Prime IRR Equity', 'DSCR (min)'], zh: ['情景', '项目IRR', '股权IRR溢价', 'DSCR (最低)'], it: ['Scenario', 'IRR di Progetto', 'Premio IRR Equity', 'DSCR (min)'], wo: ['Senaariyo', 'IRR Porose', 'Yokk IRR Equity', 'DSCR (min)'] }).map((h, idx) => (
                          <th key={h} className={`${idx === 0 ? 'text-left' : 'text-right'} px-4 py-2.5 font-semibold text-[0.75rem] text-muted-foreground`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {irrTable.map((row, i) => (
                        <tr key={row.scenario} className={`border-t border-border ${i === 1 ? 'bg-primary/5 font-medium' : ''}`}>
                          <td className="px-4 py-2.5 text-foreground text-[0.8rem]">{row.scenario}</td>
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

            {/* Risk Matrix */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{rl.section3}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{rl.section3Title}</h2>
              <div className="space-y-3">
                {risks.map(r => (
                  <div key={r.risk} className="grid grid-cols-12 gap-4 border border-border rounded p-4 bg-card">
                    <div className="sm:col-span-4 col-span-12">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">{pick({ en: 'Risk Factor', fr: 'Facteur de Risque', zh: '风险因素', it: 'Fattore di Rischio', wo: 'Njàqare' })}</p>
                      <p className="text-sm font-medium text-foreground">{r.risk}</p>
                    </div>
                    <div className="sm:col-span-2 col-span-12">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">{pick({ en: 'Severity', fr: 'Sévérité', zh: '严重程度', it: 'Gravità', wo: 'Diisaay' })}</p>
                      <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${SEVERITY_STYLE[r.severity]}`}>{translateSeverity(r.severity, language)}</span>
                    </div>
                    <div className="sm:col-span-6 col-span-12">
                      <p className="label-caps text-muted-foreground text-[0.58rem] mb-1">{pick({ en: 'Key Mitigant', fr: 'Mesure d\'Atténuation', zh: '缓解措施', it: 'Mitigante Principale', wo: 'Pexe bu Mag' })}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{r.mitigant}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="section-divider" />

            {/* Institutional Alignment */}
            <section data-pdf-section>
              <div className="flex items-center gap-3 mb-5">
                <span className="label-caps text-accent text-[0.65rem] border-l-2 border-accent pl-3">{rl.section4}</span>
              </div>
              <h2 className="font-serif text-foreground text-2xl font-bold mb-4">{rl.section4Title}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {institutions.map((inst, instIdx) => (
                  <div key={inst.name} className="flex gap-3 p-4 bg-card border border-border rounded">
                    <div className={`w-1 self-stretch rounded-full shrink-0 ${instColor(instIdx)}`} />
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
            <section data-pdf-section className="pt-4">
              <div className="border-t border-border pt-6">
                <p className="label-caps text-muted-foreground text-[0.6rem] mb-4">{rl.footnotes}</p>
                <div className="space-y-2 text-[0.7rem] text-muted-foreground leading-relaxed">
                  {lang === 'it' ? (<>
                    <p><sup>1</sup> Tutte le proiezioni finanziarie si basano su dati pubblici, benchmark di settore e modelli analitici istituzionali. I risultati effettivi possono differire in modo significativo.</p>
                    <p><sup>2</sup> Le stime di IRR riflettono i rendimenti di progetto senza leva nelle ipotesi dello scenario base. L’IRR equity include la leva a livello di progetto descritta nella sezione sulla struttura del capitale.</p>
                    <p><sup>3</sup> I riferimenti all’allineamento regolamentare hanno natura analitica e non costituiscono consulenza legale né posizioni regolamentari confermate da alcuna autorità.</p>
                    <p><sup>4</sup> Il presente documento è stato preparato da Senegal Capital Intelligence a soli fini informativi e analitici. Non costituisce sollecitazione, offerta o raccomandazione ad acquistare, vendere o investire in alcun titolo o strumento finanziario.</p>
                  </>) : lang === 'wo' ? (<>
                    <p><sup>1</sup> Xayma koppar yépp dañu sukkandiku ci xibaar yu siiw, misaal yu sektoor bi ak modeel analitig yu institisiyonel. Li dëgg-dëgg di xew mën na wuute lool.</p>
                    <p><sup>2</sup> Xayma IRR yi dañuy wone njariñu porose bi te amul levier, ci xalaatu senaariyo bu doon. IRR equity boole na levier bu porose bi ni ñu ko waxe ci pàcc struktuuru kapitaal.</p>
                    <p><sup>3</sup> Li ñu wax ci méngoo ak yoon yi analis la rekk; du digle ci yoon, du it wone xalaatu benn kilifa bu ñu dëggal.</p>
                    <p><sup>4</sup> Senegal Capital Intelligence moo defar kayit bii ngir xibaar ak analis rekk. Du woo, du joxe, du digle ci jënd, jaay walla investi ci benn titre walla jumtukaay koppar.</p>
                  </>) : lang === 'fr' ? (<>
                    <p><sup>1</sup> Toutes les projections financières sont basées sur des données publiques, des références sectorielles et des modèles analytiques institutionnels. Les résultats réels peuvent différer sensiblement.</p>
                    <p><sup>2</sup> Les estimations d'IRR reflètent les rendements du projet sans effet de levier selon les hypothèses du scénario central. L'IRR equity inclut l'effet de levier au niveau du projet tel que décrit dans la section structure de capital.</p>
                    <p><sup>3</sup> Les références à l'alignement réglementaire sont analytiques et ne constituent pas un conseil juridique ni des positions réglementaires confirmées d'une autorité.</p>
                    <p><sup>4</sup> Ce document a été préparé par Senegal Capital Intelligence à des fins d'information et d'analyse uniquement. Il ne constitue pas une sollicitation, une offre ou une recommandation d'achat, de vente ou d'investissement dans un titre ou instrument financier.</p>
                  </>) : lang === 'zh' ? (<>
                    <p><sup>1</sup> 所有财务预测基于公开数据、行业基准和机构分析模型。实际结果可能存在重大差异。</p>
                    <p><sup>2</sup> IRR估算反映基准情景假设下的项目无杠杆回报。股权IRR包含资本结构部分所述的项目层面杠杆。</p>
                    <p><sup>3</sup> 监管对齐引用为分析性质，不代表法律建议或任何机构确认的监管立场。</p>
                    <p><sup>4</sup> 本文件由塞内加尔资本情报机构仅为信息和分析目的编制。不构成任何证券或金融工具的招揽、要约或买卖建议。</p>
                  </>) : (<>
                    <p><sup>1</sup> All financial projections are based on publicly available data, industry benchmarks, and institutional analytical models. Actual outcomes may differ materially.</p>
                    <p><sup>2</sup> IRR estimates reflect unlevered project returns at base case assumptions. Equity IRR includes project-level leverage as described in the capital stack section.</p>
                    <p><sup>3</sup> Regulatory alignment references are analytical and do not represent legal advice or confirmed regulatory positions of any authority.</p>
                    <p><sup>4</sup> This document has been prepared by Senegal Capital Intelligence for informational and analytical purposes only. It does not constitute a solicitation, offer, or recommendation to buy, sell, or invest in any security or financial instrument.</p>
                  </>)}
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <p className="label-caps text-muted-foreground text-[0.58rem]">Senegal Capital Intelligence</p>
                    <p className="text-xs text-muted-foreground">{rl.sovereignResearch} · {reportDate}</p>
                  </div>
                  <p className="font-mono text-muted-foreground text-[0.65rem]">{rptNum}</p>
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

export default DealReport;
