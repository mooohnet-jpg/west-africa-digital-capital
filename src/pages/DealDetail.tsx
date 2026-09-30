import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Download, FileText, Send, Loader2, Lock,
  TrendingUp, Shield, AlertTriangle, Activity, Clock, Globe2,
  CheckCircle2, ChevronRight
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';
import ScrollReveal from '@/components/ScrollReveal';
import { localizeDealContent, translateDealStage, translateDealStatus, translateScenario, translateSeverity, type UiLanguage } from '@/lib/deal-localization';

type Stage = 'Origination' | 'Structuring' | 'Due Diligence' | 'Term Sheet' | 'Closing';
type Status = 'Active' | 'Monitoring' | 'Closed';

interface Deal {
  id: string;
  name: string;
  sector: string;
  country: string;
  stage: Stage;
  status: Status;
  capital_requirement: string;
  target_return: string;
  timeline: string;
  tags: string[];
  summary: string;
  locked: boolean;
  institutional_only: boolean;
  sort_order: number;
}

interface DealDocument {
  id: string;
  deal_id: string;
  name: string;
  description: string | null;
  file_path: string;
  file_type: string;
  file_size: number | null;
  created_at: string;
}

const STAGE_ORDER: Stage[] = ['Origination', 'Structuring', 'Due Diligence', 'Term Sheet', 'Closing'];

const STAGE_COLORS: Record<Stage, string> = {
  'Origination': 'bg-muted-foreground/20 text-muted-foreground',
  'Structuring': 'bg-primary/15 text-primary',
  'Due Diligence': 'bg-accent/15 text-accent',
  'Term Sheet': 'bg-secondary/15 text-secondary',
  'Closing': 'bg-emerald-500/15 text-emerald-600',
};

// Pick a localized string across the five supported languages
const pick = (lang: UiLanguage, en: string, fr: string, zh: string, it: string, wo: string) =>
  lang === 'fr' ? fr : lang === 'zh' ? zh : lang === 'it' ? it : lang === 'wo' ? wo : en;

// Generate realistic capital stack data based on deal
const getCapitalStack = (deal: Deal, lang: UiLanguage) => {
  const totalStr = deal.capital_requirement.replace(/[^0-9.]/g, '');
  const total = parseFloat(totalStr) || 100;
  const isMining = deal.sector === 'Mining';
  const isEnergy = deal.sector === 'Energy & Gas';

  const n = (en: string, fr: string, zh: string, it: string, wo: string) => pick(lang, en, fr, zh, it, wo);

  if (isEnergy) return [
    { name: n('DFI Senior Debt', 'Dette Senior DFI', 'DFI高级债务', 'Debito Senior DFI', 'Bor Senior DFI'), amount: +(total * 0.40).toFixed(1), fill: 'hsl(var(--primary))' },
    { name: n('ECA Guarantee', 'Garantie ACE', 'ECA担保', 'Garanzia ECA', 'Garanti ECA'), amount: +(total * 0.25).toFixed(1), fill: 'hsl(var(--secondary))' },
    { name: n('Commercial Tranche', 'Tranche Commerciale', '商业分层', 'Tranche Commerciale', 'Tranche Komersiyal'), amount: +(total * 0.20).toFixed(1), fill: 'hsl(var(--accent))' },
    { name: n('Equity', 'Fonds Propres', '股权', 'Capitale Proprio', 'Alalu Boroom'), amount: +(total * 0.15).toFixed(1), fill: 'hsl(var(--primary-light))' },
  ];
  if (isMining) return [
    { name: n('Royalty Stream', 'Flux de Redevance', '特许权收益流', 'Flusso di Royalty', 'Rawaayu Njëg Sañ-sañ'), amount: +(total * 0.45).toFixed(1), fill: 'hsl(var(--accent))' },
    { name: n('AfDB Guarantee', 'Garantie BAD', 'AfDB担保', 'Garanzia AfDB', 'Garanti AfDB'), amount: +(total * 0.30).toFixed(1), fill: 'hsl(var(--primary))' },
    { name: n('Commercial Debt', 'Dette Commerciale', '商业债务', 'Debito Commerciale', 'Bor Komersiyal'), amount: +(total * 0.25).toFixed(1), fill: 'hsl(var(--secondary))' },
  ];
  return [
    { name: n('Senior Debt', 'Dette Senior', '高级债务', 'Debito Senior', 'Bor Senior'), amount: +(total * 0.50).toFixed(1), fill: 'hsl(var(--primary))' },
    { name: n('Mezzanine', 'Mezzanine', '夹层融资', 'Mezzanino', 'Mezzanine'), amount: +(total * 0.25).toFixed(1), fill: 'hsl(var(--accent))' },
    { name: n('Equity', 'Fonds Propres', '股权', 'Capitale Proprio', 'Alalu Boroom'), amount: +(total * 0.25).toFixed(1), fill: 'hsl(var(--secondary))' },
  ];
};

// Parse IRR range like "9–12% IRR" → [9, 12]
const parseIRR = (irrStr: string): [number, number] => {
  const nums = irrStr.match(/[\d.]+/g);
  if (!nums || nums.length < 2) return [8, 12];
  return [parseFloat(nums[0]), parseFloat(nums[1])];
};

const getIRRSensitivity = (deal: Deal) => {
  const [low, high] = parseIRR(deal.target_return);
  const mid = (low + high) / 2;
  return [
    { scenario: 'Bear Case', baseIRR: +(low - 2).toFixed(1), stressIRR: +(low - 4).toFixed(1) },
    { scenario: 'Downside', baseIRR: +(low - 0.5).toFixed(1), stressIRR: +(low - 1.5).toFixed(1) },
    { scenario: 'Base Case', baseIRR: +mid.toFixed(1), stressIRR: +mid.toFixed(1) },
    { scenario: 'Upside', baseIRR: +(high + 0.5).toFixed(1), stressIRR: +(high + 1).toFixed(1) },
    { scenario: 'Bull Case', baseIRR: +(high + 2).toFixed(1), stressIRR: +(high + 3.5).toFixed(1) },
  ];
};

const getRiskMatrix = (deal: Deal, lang: UiLanguage) => {
  const n = (en: string, fr: string, zh: string, it: string, wo: string) => pick(lang, en, fr, zh, it, wo);
  const base = [
    { risk: n('Sovereign / Political Risk', 'Risque Souverain / Politique', '主权/政治风险', 'Rischio Sovrano / Politico', 'Rìsk Souveren / Politig'), likelihood: 'Low', impact: 'High', mitigation: n('Multilateral DFI co-investment provides implicit sovereign comfort; bilateral treaty protections in place.', 'Le co-investissement multilatéral DFI offre un confort souverain implicite ; protections bilatérales en place.', '多边DFI联合投资提供隐性主权保障；双边条约保护已到位。', 'Il co-investimento multilaterale DFI fornisce una garanzia sovrana implicita; protezioni da trattati bilaterali in essere.', 'Boolewaale koppar ak DFI yu bare dafay joxe kaaraange souveren; aji-aar yu bilateral ñu leen teg.') },
    { risk: n('Currency & FX Risk', 'Risque de Change', '货币与外汇风险', 'Rischio Valutario & Cambi', 'Rìsk Xaalis ak Coppite'), likelihood: 'Medium', impact: 'Medium', mitigation: n('USD-denominated revenue streams with partial CFA franc hedging via BCEAO mechanisms.', 'Flux de revenus libellés en USD avec couverture partielle en franc CFA via les mécanismes BCEAO.', '以美元计价的收入流，通过BCEAO机制进行部分CFA法郎对冲。', 'Flussi di ricavi denominati in USD con copertura parziale in franchi CFA tramite i meccanismi BCEAO.', 'Rawaayu xaalis ci USD ak aar bu tollook ci franc CFA jaarale ci mecanism yu BCEAO.') },
    { risk: n('Regulatory / Permitting Risk', 'Risque Réglementaire / Permis', '监管/许可风险', 'Rischio Regolamentare / Autorizzativo', 'Rìsk Àtte / Ndigal'), likelihood: 'Low', impact: 'High', mitigation: n('Government of Senegal classified as strategic infrastructure; fast-track permitting engaged.', 'Le Gouvernement du Sénégal a classé le projet comme infrastructure stratégique ; permis accélérés engagés.', '塞内加尔政府将其列为战略基础设施；快速审批已启动。', 'Il Governo del Senegal lo ha classificato come infrastruttura strategica; procedura autorizzativa accelerata avviata.', 'Nguuru Senegaal teg ko ci infrastriktir bu strategig; ndigal yu gaaw ñu leen tàmbali.') },
    { risk: n('Construction / Completion Risk', 'Risque de Construction / Achèvement', '建设/完工风险', 'Rischio di Costruzione / Completamento', 'Rìsk Tabax / Mottali'), likelihood: 'Medium', impact: 'High', mitigation: n('Fixed-price EPC contract with liquidated damages; performance bonds from Tier-1 contractor.', 'Contrat EPC à prix fixe avec dommages-intérêts ; cautions de bonne exécution d\'un entrepreneur de rang 1.', '固定价格EPC合同附违约金条款；一级承包商提供履约保函。', 'Contratto EPC a prezzo fisso con penali contrattuali; garanzie di performance da appaltatore di primo livello.', 'Kontaraa EPC bu njëg dëgër ak alamaan; garanti liggéey bu jóge ci tabaxkat bu Tier-1.') },
    { risk: n('Offtake / Revenue Risk', 'Risque d\'Offtake / Revenu', '承购/收入风险', 'Rischio di Offtake / Ricavi', 'Rìsk Jënd / Rawaay'), likelihood: 'Low', impact: 'High', mitigation: n('Long-term offtake agreements with investment-grade counterparties; minimum revenue guarantees.', 'Contrats d\'achat à long terme avec des contreparties investment-grade ; garanties de revenu minimum.', '与投资级交易对手签订长期承购协议；最低收入保障。', 'Accordi di offtake a lungo termine con controparti investment-grade; garanzie di ricavo minimo.', 'Kontaraa jënd yu gudd ak partenaire yu am investment-grade; garanti rawaay bu gën a tuuti.') },
    { risk: n('ESG / Reputational Risk', 'Risque ESG / Réputation', 'ESG/声誉风险', 'Rischio ESG / Reputazionale', 'Rìsk ESG / Tur'), likelihood: 'Low', impact: 'Medium', mitigation: n('IFC Performance Standards compliance; independent environmental monitoring committee.', 'Conformité aux normes de performance IFC ; comité de surveillance environnementale indépendant.', '符合IFC绩效标准；独立环境监测委员会。', 'Conformità agli IFC Performance Standards; comitato indipendente di monitoraggio ambientale.', 'Topp normes yu IFC Performance; komite bu wuute buy saytu wàll gi.') },
  ];
  if (deal.sector === 'Digital Finance') {
    base[2] = { risk: n('Regulatory / Sandbox Risk', 'Risque Réglementaire / Sandbox', '监管/沙盒风险', 'Rischio Regolamentare / Sandbox', 'Rìsk Àtte / Sandbox'), likelihood: 'Medium', impact: 'High', mitigation: n('BCEAO sandbox engagement ongoing; MAS co-regulatory dialogue provides dual jurisdiction comfort.', 'Engagement dans le sandbox BCEAO en cours ; le dialogue co-réglementaire MAS offre un confort de double juridiction.', 'BCEAO沙盒参与进行中；MAS协同监管对话提供双重管辖保障。', 'Partecipazione al sandbox BCEAO in corso; il dialogo co-regolamentare con MAS offre una garanzia di doppia giurisdizione.', 'Bokk ci sandbox bu BCEAO angi dox; waxtaan ak MAS ci wàllu àtte dafay joxe kaaraange ci ñaari juridiksion.') };
  }
  return base;
};

const LIKELIHOOD_COLOR: Record<string, string> = {
  Low: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  Medium: 'text-accent bg-accent/10 border-accent/20',
  High: 'text-destructive bg-destructive/10 border-destructive/20',
};

const getCommitmentRanges = (lang: UiLanguage) => {
  if (lang === 'fr') return ['Moins de 5M$', '5M$ – 25M$', '25M$ – 50M$', '50M$ – 100M$', '100M$+'];
  if (lang === 'zh') return ['低于500万美元', '500万–2500万美元', '2500万–5000万美元', '5000万–1亿美元', '1亿美元以上'];
  if (lang === 'it') return ['Meno di 5M$', '5M$ – 25M$', '25M$ – 50M$', '50M$ – 100M$', 'Oltre 100M$'];
  if (lang === 'wo') return ['Lu gën a tuuti 5M$', '5M$ – 25M$', '25M$ – 50M$', '50M$ – 100M$', '100M$ ak lu ëpp'];
  return ['Under $5M', '$5M – $25M', '$25M – $50M', '$50M – $100M', '$100M+'];
};

const formatBytes = (bytes: number | null) => {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const DealDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { language } = useLanguage();
  const lang = language;
  const navigate = useNavigate();

  const dl = lang === 'fr'
    ? { capital: 'Capital', targetReturn: 'Rendement Cible', timeline: 'Calendrier', execSummary: 'Résumé Exécutif', capitalStack: 'Structure du Capital', financingStructure: 'Structure de Financement', total: 'Total', irrSensitivity: 'Analyse de Sensibilité IRR', scenarioAnalysis: 'Analyse de Scénarios', riskMatrix: 'Matrice de Risques', riskFactor: 'Facteur de Risque', likelihood: 'Probabilité', impact: 'Impact', mitigation: 'Atténuation', dealDocuments: 'Documents', noDocuments: 'Aucun document joint.', documentsNote: 'Documents ajoutés par l\'équipe.', expressInterest: 'Exprimer un Intérêt', fullName: 'Nom Complet', institution: 'Institution', commitmentRange: 'Engagement Indicatif', message: 'Message', selectRange: 'Sélectionner (optionnel)', signInRequired: 'Connectez-vous pour exprimer votre intérêt.', signIn: 'Se Connecter', interestRegistered: 'Intérêt Enregistré', interestBody: 'Votre expression d\'intérêt a été soumise. Un gestionnaire vous contactera sous 48 heures.', submitInterest: 'Soumettre l\'Intérêt', confidential: 'Confidentiel.', backToPipeline: 'Retour au Pipeline', viewReport: 'Voir le Rapport PDF', restricted: 'Intelligence Restreinte', restrictedBody: 'Les analyses complètes nécessitent un compte authentifié.', accessPortal: 'Accéder au Portail', dealNotFound: 'Transaction non trouvée', backToDealFlow: '← Retour aux Transactions', institutionalOnly: 'Institutionnel Uniquement', baseIRR: 'IRR de Base', stressedIRR: 'IRR Sous Stress', scenario: 'Scénario', sensitivityNote: 'Modélisation de sensibilité sur des scénarios macro, fx et d\'offtake.' }
    : lang === 'zh'
    ? { capital: '资本', targetReturn: '目标回报', timeline: '时间线', execSummary: '执行摘要', capitalStack: '资本结构', financingStructure: '融资结构', total: '总计', irrSensitivity: 'IRR敏感性分析', scenarioAnalysis: '情景分析', riskMatrix: '风险矩阵', riskFactor: '风险因素', likelihood: '可能性', impact: '影响', mitigation: '缓解措施', dealDocuments: '文档', noDocuments: '暂无附件。', documentsNote: '由交易团队添加。', expressInterest: '表达参与意向', fullName: '全名', institution: '机构', commitmentRange: '意向承诺范围', message: '消息', selectRange: '选择（可选）', signInRequired: '请登录以表达兴趣。', signIn: '登录', interestRegistered: '意向已登记', interestBody: '您的意向表达已提交给交易团队。关系经理将在48小时内联系您。', submitInterest: '提交意向', confidential: '机密。', backToPipeline: '返回管道', viewReport: '查看PDF报告', restricted: '受限情报', restrictedBody: '完整的交易分析需要认证账户。', accessPortal: '访问情报门户', dealNotFound: '未找到交易', backToDealFlow: '← 返回交易流', institutionalOnly: '仅限机构', baseIRR: '基础IRR', stressedIRR: '压力IRR', scenario: '情景', sensitivityNote: '基于宏观、外汇和承购压力情景的敏感性建模。' }
    : lang === 'it'
    ? { capital: 'Capitale', targetReturn: 'Rendimento Obiettivo', timeline: 'Cronoprogramma', execSummary: 'Sintesi Esecutiva', capitalStack: 'Struttura del Capitale', financingStructure: 'Struttura di Finanziamento', total: 'Totale', irrSensitivity: 'Analisi di Sensibilità IRR', scenarioAnalysis: 'Analisi di Scenario', riskMatrix: 'Matrice dei Rischi', riskFactor: 'Fattore di Rischio', likelihood: 'Probabilità', impact: 'Impatto', mitigation: 'Mitigazione', dealDocuments: 'Documenti dell\'Operazione', noDocuments: 'Nessun documento allegato.', documentsNote: 'I documenti sono caricati dal team dell\'operazione.', expressInterest: 'Manifestare Interesse alla Partecipazione', fullName: 'Nome e Cognome', institution: 'Istituzione', commitmentRange: 'Impegno Indicativo', message: 'Messaggio', selectRange: 'Seleziona intervallo (facoltativo)', signInRequired: 'Accedi per manifestare interesse in questa operazione.', signIn: 'Accedi', interestRegistered: 'Interesse Registrato', interestBody: 'La sua manifestazione di interesse è stata inviata al team dell\'operazione. Un relationship manager la contatterà entro 48 ore.', submitInterest: 'Invia Manifestazione di Interesse', confidential: 'Riservato — non condiviso esternamente.', backToPipeline: 'Torna alla Pipeline', viewReport: 'Vedi Rapporto PDF', restricted: 'Intelligence Riservata', restrictedBody: 'Analisi complete, struttura del capitale, matrice dei rischi e documenti istituzionali richiedono un account autenticato.', accessPortal: 'Accedi al Portale Intelligence', dealNotFound: 'Operazione non trovata', backToDealFlow: '← Torna al Deal Flow', institutionalOnly: 'Solo Istituzionale', baseIRR: 'IRR Caso Base', stressedIRR: 'IRR sotto Stress', scenario: 'Scenario', sensitivityNote: 'Sensibilità modellata su scenari di stress macroeconomici, valutari e di offtake. Il caso base assume il contesto dei tassi della banca centrale al primo trimestre 2026.' }
    : lang === 'wo'
    ? { capital: 'Alal', targetReturn: 'Njariñ bu ñu Bëgg', timeline: 'Jaar-jaaru Waxtu', execSummary: 'Xàmmeel bu Gàtt', capitalStack: 'Struktuur bu Alal', financingStructure: 'Struktuur bu Koppar', total: 'Mboolem', irrSensitivity: 'Saytu Sensibilite bu IRR', scenarioAnalysis: 'Saytu Senaaryo yi', riskMatrix: 'Matris bu Rìsk yi', riskFactor: 'Faktoor bu Rìsk', likelihood: 'Ndax mën na am', impact: 'Njeexital', mitigation: 'Way-wàññi', dealDocuments: 'Kayit yu Njaay gi', noDocuments: 'Amul kayit bu ñu boole.', documentsNote: 'Ekip bu njaay gi ñoo di yokk kayit yi.', expressInterest: 'Wax sa Bëgg-bëgg ci Bokk', fullName: 'Tur wu Mat', institution: 'Institisyon', commitmentRange: 'Ngëneel bu ñu Xalaat', message: 'Bataaxal', selectRange: 'Tànn ngëneel (soxlawul)', signInRequired: 'Dugg ngir wax sa bëgg-bëgg ci njaay bii.', signIn: 'Dugg', interestRegistered: 'Bëgg-bëgg bi Ñu ko Bind', interestBody: 'Sa bëgg-bëgg yónnee nañu ko ekip bu njaay gi. Kenn ci ñoom dina la woo ci 48 waxtu.', submitInterest: 'Yónnee Bëgg-bëgg bi', confidential: 'Sekere — duñu ko wall ci biti.', backToPipeline: 'Dellu ci Pipeline bi', viewReport: 'Xool Rapoor PDF bi', restricted: 'Xibaar yu Tëj', restrictedBody: 'Saytu yu mat, struktuur bu alal, matris bu rìsk ak kayit yu institisyonel dañu laaj kont bu ñu wóoral.', accessPortal: 'Dugg ci Portaal bu Xibaar', dealNotFound: 'Gisuñu njaay gi', backToDealFlow: '← Dellu ci Deal Flow', institutionalOnly: 'Institisyon rekk', baseIRR: 'IRR bu Sédd', stressedIRR: 'IRR ci Jafe-jafe', scenario: 'Senaaryo', sensitivityNote: 'Sensibilite bi ñu ko saytu ci senaaryo yu makro, coppite xaalis ak jënd. Sédd bi dafa jàppe njëgu bànk bu mag bi ci trimes bu njëkk 2026.' }
    : { capital: 'Capital', targetReturn: 'Target Return', timeline: 'Timeline', execSummary: 'Executive Summary', capitalStack: 'Capital Stack', financingStructure: 'Financing Structure', total: 'Total', irrSensitivity: 'IRR Sensitivity Analysis', scenarioAnalysis: 'Scenario Analysis', riskMatrix: 'Risk Matrix', riskFactor: 'Risk Factor', likelihood: 'Likelihood', impact: 'Impact', mitigation: 'Mitigation', dealDocuments: 'Deal Documents', noDocuments: 'No documents attached yet.', documentsNote: 'Documents are added by the deal team.', expressInterest: 'Express Participation Interest', fullName: 'Full Name', institution: 'Institution', commitmentRange: 'Indicative Commitment Range', message: 'Message', selectRange: 'Select range (optional)', signInRequired: 'Sign in to express interest in this deal.', signIn: 'Sign In', interestRegistered: 'Interest Registered', interestBody: 'Your expression of interest has been submitted to the deal team. A relationship manager will contact you within 48 hours.', submitInterest: 'Submit Interest', confidential: 'Confidential — not shared externally.', backToPipeline: 'Back to Pipeline', viewReport: 'View PDF Report', restricted: 'Restricted Intelligence', restrictedBody: 'Full deal analytics, capital stack, risk matrix, and institutional documents require an authenticated account.', accessPortal: 'Access Intelligence Portal', dealNotFound: 'Deal not found', backToDealFlow: '← Back to Deal Flow', institutionalOnly: 'Institutional Only', baseIRR: 'Base Case IRR', stressedIRR: 'Stressed IRR', scenario: 'Scenario', sensitivityNote: 'Sensitivity modelled across macro, fx, and offtake stress scenarios. Base case assumes central bank rate environment as of Q1 2026.' };

  const [deal, setDeal] = useState<Deal | null>(null);
  const [documents, setDocuments] = useState<DealDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Interest form
  const [formData, setFormData] = useState({
    full_name: '',
    institution: '',
    commitment_range: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchDeal = async () => {
      setLoading(true);
      const [{ data: dealData, error: dealErr }, { data: docData }] = await Promise.all([
        supabase.from('deals').select('*').eq('id', id).maybeSingle(),
        supabase.from('deal_documents').select('*').eq('deal_id', id).order('created_at', { ascending: true }),
      ]);
      if (dealErr || !dealData) { setNotFound(true); setLoading(false); return; }
      setDeal(dealData as Deal);
      setDocuments((docData as DealDocument[]) || []);
      setLoading(false);
    };
    fetchDeal();
  }, [id]);

  // Pre-fill form from user profile
  useEffect(() => {
    if (!user) return;
    supabase.from('profiles').select('full_name, institution').eq('user_id', user.id).maybeSingle()
      .then(({ data }) => {
        if (data) setFormData(f => ({ ...f, full_name: data.full_name || '', institution: data.institution || '' }));
      });
  }, [user]);

  const handleDownload = async (doc: DealDocument) => {
    if (!user) { navigate('/login'); return; }
    setDownloading(doc.id);
    const { data, error } = await supabase.storage.from('deal-documents').createSignedUrl(doc.file_path, 60);
    if (!error && data?.signedUrl) {
      const a = document.createElement('a');
      a.href = data.signedUrl;
      a.download = doc.name;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    setDownloading(null);
  };

  const handleSubmitInterest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !deal) return;
    setSubmitting(true);
    setFormError(null);
    const { error } = await supabase.from('deal_inquiries').insert({
      deal_id: deal.id,
      user_id: user.id,
      full_name: formData.full_name.trim(),
      institution: formData.institution.trim(),
      commitment_range: formData.commitment_range,
      message: formData.message.trim(),
    });
    if (error) setFormError(error.message);
    else setSubmitted(true);
    setSubmitting(false);
  };

  if (loading) return (
    <div className="min-h-screen pt-16 flex items-center justify-center">
      <Loader2 size={24} className="text-accent animate-spin" />
    </div>
  );

  if (notFound || !deal) return (
    <div className="min-h-screen pt-16 flex flex-col items-center justify-center gap-4">
      <p className="font-serif text-2xl text-foreground">{dl.dealNotFound}</p>
      <Link to="/deal-flow" className="text-accent hover:text-accent-light text-sm transition-colors">{dl.backToDealFlow}</Link>
    </div>
  );

  const isLocked = deal.locked && !user;
  const localizedDeal = localizeDealContent(deal, language);
  const capitalStack = getCapitalStack(deal, language);
  const irrData = getIRRSensitivity(deal).map(d => ({ ...d, scenario: translateScenario(d.scenario, language) }));
  const risks = getRiskMatrix(deal, language);
  const commitmentRanges = getCommitmentRanges(language);
  const unit = deal.capital_requirement.includes('B') ? 'B' : 'M';

  return (
    <div className="min-h-screen pt-16 print:pt-0">
      {/* Breadcrumb */}
      <div className="bg-atlantic-900 border-b border-sand-200/10 print:hidden">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-xs text-sand-400">
            <Link to="/deal-flow" className="text-sand-100 hover:text-accent transition-colors flex items-center gap-1.5 font-medium">
              <ArrowLeft size={11} /> {dl.backToPipeline}
            </Link>
            <ChevronRight size={11} className="text-sand-500" />
            <span className="text-sand-200 truncate max-w-xs">{localizedDeal.name}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-atlantic-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, hsl(38,62%,52%) 0%, transparent 60%)' }} />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal variant="fade-up">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className={`label-caps text-[0.65rem] px-2.5 py-1 rounded ${STAGE_COLORS[deal.stage]}`}>{translateDealStage(deal.stage, language)}</span>
              <span className="label-caps text-[0.65rem] text-sand-200 border border-sand-200/20 px-2.5 py-1 rounded bg-atlantic-800/50">{translateDealStatus(deal.status, language)}</span>
              <span className="label-caps text-[0.65rem] text-sand-200 border border-sand-200/20 px-2.5 py-1 rounded bg-atlantic-800/50">{localizedDeal.sector}</span>
              <span className="label-caps text-[0.65rem] text-sand-200 border border-sand-200/20 px-2.5 py-1 rounded flex items-center gap-1 bg-atlantic-800/50">
                <Globe2 size={9} /> {localizedDeal.country}
              </span>
              {deal.institutional_only && (
                <span className="label-caps text-[0.65rem] text-accent border border-accent/30 px-2.5 py-1 rounded flex items-center gap-1">
                   <Shield size={9} /> {dl.institutionalOnly}
                </span>
              )}
            </div>
            <h1 className="font-serif text-sand-50 text-3xl md:text-4xl font-bold max-w-3xl leading-tight mb-6">
              {localizedDeal.name}
            </h1>
            <div className="grid grid-cols-3 md:grid-cols-3 gap-4 max-w-lg">
              {[
                { label: dl.capital, value: deal.capital_requirement },
                { label: dl.targetReturn, value: deal.target_return },
                { label: dl.timeline, value: deal.timeline },
              ].map(m => (
                <div key={m.label} className="bg-sand-50/5 border border-sand-200/10 rounded p-3">
                  <p className="label-caps text-sand-500 text-[0.55rem] mb-1">{m.label}</p>
                  <p className="font-serif text-sand-100 text-base font-semibold">{m.value}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stage Progress */}
      <div className="bg-atlantic-900/60 border-b border-sand-200/10 py-4 print:hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2">
            {STAGE_ORDER.map((s, i) => {
              const current = STAGE_ORDER.indexOf(deal.stage);
              return (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div className={`h-1 flex-1 rounded-full transition-colors ${i <= current ? 'bg-accent' : 'bg-sand-200/10'}`} title={s} />
                  {i < STAGE_ORDER.length - 1 && null}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-1.5">
            {STAGE_ORDER.map(s => (
              <span key={s} className={`label-caps text-[0.5rem] ${deal.stage === s ? 'text-accent' : 'text-sand-500'}`}>{translateDealStage(s, language)}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Access gate for locked deals */}
      {isLocked ? (
        <div className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-lg text-center">
            <Lock size={40} className="text-accent mx-auto mb-5 opacity-60" />
            <h2 className="font-serif text-2xl font-bold text-foreground mb-3">{dl.restricted}</h2>
            <p className="text-muted-foreground text-sm mb-6">{dl.restrictedBody}</p>
            <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-atlantic-900 font-semibold rounded hover:bg-accent-light transition-colors">
              {dl.accessPortal}
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-background">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-5xl mx-auto space-y-12">

              {/* Executive Summary */}
              <ScrollReveal variant="fade-up">
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-border" />
                    <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.execSummary}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="bg-card border border-border rounded p-6 shadow-card">
                    <p className="text-foreground leading-relaxed body-editorial">{localizedDeal.summary}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border">
                      {localizedDeal.tags.map(t => (
                        <span key={t} className="label-caps text-[0.55rem] border border-border text-muted-foreground px-2 py-0.5 rounded">{t}</span>
                      ))}
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              {/* Capital Stack */}
              <ScrollReveal variant="fade-up">
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-border" />
                    <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.capitalStack}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="bg-card border border-border rounded p-6 shadow-card">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                        <p className="font-serif text-foreground text-lg font-semibold mb-2">{dl.financingStructure}</p>
                        <p className="text-muted-foreground text-sm mb-5">{dl.total}: {deal.capital_requirement}</p>
                        <div className="space-y-3">
                          {capitalStack.map(item => {
                            const pct = Math.round((item.amount / capitalStack.reduce((s, i) => s + i.amount, 0)) * 100);
                            return (
                              <div key={item.name}>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs font-medium text-foreground">{item.name}</span>
                                  <span className="text-xs text-muted-foreground">{pct}% · {item.amount}{unit}</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${pct}%`, background: item.fill }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={capitalStack} layout="vertical" barSize={18}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                            <XAxis type="number" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={v => `${v}${unit}`} />
                            <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                            <Tooltip
                              formatter={(v) => [`${v}${unit}`, 'Amount']}
                              contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '4px', fontSize: 11 }}
                            />
                            <Bar dataKey="amount" radius={[0, 3, 3, 0]}>
                              {capitalStack.map((entry, i) => (
                                <rect key={i} fill={entry.fill} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              {/* IRR Sensitivity */}
              <ScrollReveal variant="fade-up">
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-border" />
                    <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.irrSensitivity}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="bg-card border border-border rounded p-6 shadow-card">
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                      <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={irrData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="scenario" tick={{ fontSize: 9, fill: 'hsl(var(--muted-foreground))' }} />
                            <YAxis tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={v => `${v}%`} />
                            <Tooltip
                              formatter={(v) => [`${v}%`]}
                              contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '4px', fontSize: 11 }}
                            />
                            <Legend wrapperStyle={{ fontSize: 11 }} />
                            <Line type="monotone" dataKey="baseIRR" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} name={dl.baseIRR} />
                            <Line type="monotone" dataKey="stressIRR" stroke="hsl(var(--accent))" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3 }} name={dl.stressedIRR} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      <div>
                        <p className="font-serif text-foreground font-semibold mb-3">{dl.scenarioAnalysis}</p>
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-2 text-muted-foreground font-medium label-caps text-[0.6rem]">{dl.scenario}</th>
                              <th className="text-right py-2 text-muted-foreground font-medium label-caps text-[0.6rem]">{dl.baseIRR}</th>
                              <th className="text-right py-2 text-muted-foreground font-medium label-caps text-[0.6rem]">{dl.stressedIRR}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {irrData.map(row => (
                              <tr key={row.scenario} className="border-b border-border/50 hover:bg-muted/40 transition-colors">
                                <td className="py-2.5 text-foreground font-medium">{row.scenario}</td>
                                <td className="py-2.5 text-right font-mono text-primary">{row.baseIRR}%</td>
                                <td className="py-2.5 text-right font-mono text-accent">{row.stressIRR}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="text-muted-foreground text-[0.65rem] mt-3 leading-relaxed">{dl.sensitivityNote}</p>
                      </div>
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              {/* Risk Matrix */}
              <ScrollReveal variant="fade-up">
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-border" />
                    <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.riskMatrix}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="bg-card border border-border rounded shadow-card overflow-x-auto">
                    <table className="w-full text-xs min-w-[600px]">
                      <thead className="bg-muted/60 border-b border-border">
                        <tr>
                          <th className="text-left px-5 py-3 label-caps text-[0.6rem] text-muted-foreground w-[28%]">{dl.riskFactor}</th>
                          <th className="text-center px-3 py-3 label-caps text-[0.6rem] text-muted-foreground w-[11%]">{dl.likelihood}</th>
                          <th className="text-center px-3 py-3 label-caps text-[0.6rem] text-muted-foreground w-[11%]">{dl.impact}</th>
                          <th className="text-left px-5 py-3 label-caps text-[0.6rem] text-muted-foreground">{dl.mitigation}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {risks.map((r, i) => (
                          <tr key={r.risk} className={`border-b border-border/50 ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                            <td className="px-5 py-3.5 text-foreground font-medium leading-snug">{r.risk}</td>
                            <td className="px-3 py-3.5 text-center">
                              <span className={`label-caps text-[0.58rem] px-2 py-0.5 rounded border ${LIKELIHOOD_COLOR[r.likelihood]}`}>
                                {translateSeverity(r.likelihood, language)}
                              </span>
                            </td>
                            <td className="px-3 py-3.5 text-center">
                              <span className={`label-caps text-[0.58rem] px-2 py-0.5 rounded border ${LIKELIHOOD_COLOR[r.impact]}`}>
                                {translateSeverity(r.impact, language)}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-muted-foreground leading-relaxed">{r.mitigation}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </ScrollReveal>

              {/* Documents */}
              {user && (
                <ScrollReveal variant="fade-up">
                  <section>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-px flex-1 bg-border" />
                      <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.dealDocuments}</span>
                      <div className="h-px flex-1 bg-border" />
                    </div>
                    <div className="bg-card border border-border rounded shadow-card">
                      {documents.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground">
                          <FileText size={28} className="mx-auto mb-2 opacity-30" />
                           <p className="text-sm">{dl.noDocuments}</p>
                           <p className="text-xs mt-1">{dl.documentsNote}</p>
                        </div>
                      ) : (
                        <div className="divide-y divide-border">
                          {documents.map(doc => (
                            <div key={doc.id} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-muted/30 transition-colors">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 bg-primary/10 rounded flex items-center justify-center shrink-0">
                                  <FileText size={14} className="text-primary" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {doc.description || doc.file_type} {doc.file_size ? `· ${formatBytes(doc.file_size)}` : ''}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleDownload(doc)}
                                disabled={downloading === doc.id}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded hover:bg-primary/20 transition-colors disabled:opacity-50 shrink-0"
                              >
                                {downloading === doc.id
                                  ? <Loader2 size={11} className="animate-spin" />
                                  : <Download size={11} />}
                                {pick(lang, 'Download', 'Télécharger', '下载', 'Scarica', 'Yeb')}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="px-5 py-3 bg-muted/30 border-t border-border">
                        <p className="text-[0.65rem] text-muted-foreground flex items-center gap-1.5">
                          <Shield size={10} className="text-accent" />
                          {pick(lang, 'Documents are for authorized recipients only. Redistribution is strictly prohibited. Printing disabled on institutional documents.', 'Documents réservés aux destinataires autorisés. Toute redistribution est strictement interdite. Impression désactivée pour les documents institutionnels.', '文件仅限授权接收方使用。严禁再次分发。机构文件已禁用打印。', 'Documenti riservati esclusivamente ai destinatari autorizzati. Qualsiasi ridistribuzione è severamente vietata. Stampa disabilitata sui documenti istituzionali.', 'Kayit yi ñoo ngi ci ñi ñu may rekk. Wallaate ko tere na lool. Impërime tëj nañu ko ci kayit yu institisyonel.')}
                        </p>
                      </div>
                    </div>
                  </section>
                </ScrollReveal>
              )}

              {/* Interest Form */}
              <ScrollReveal variant="fade-up">
                <section>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-border" />
                    <span className="label-caps text-muted-foreground text-[0.65rem]">{dl.expressInterest}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <div className="bg-card border border-border rounded p-6 shadow-card">
                    {!user ? (
                      <div className="text-center py-6">
                        <Lock size={28} className="text-muted-foreground mx-auto mb-3 opacity-40" />
                        <p className="text-muted-foreground text-sm mb-4">{dl.signInRequired}</p>
                        <Link to="/login" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors">
                          {dl.signIn}
                        </Link>
                      </div>
                    ) : submitted ? (
                      <div className="text-center py-8">
                        <CheckCircle2 size={36} className="text-secondary mx-auto mb-3" />
                        <p className="font-serif text-foreground text-lg font-semibold mb-2">{dl.interestRegistered}</p>
                        <p className="text-muted-foreground text-sm max-w-sm mx-auto">{dl.interestBody}</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmitInterest} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="label-caps text-muted-foreground text-[0.65rem] block mb-1.5">{dl.fullName} *</label>
                            <input
                              className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
                              value={formData.full_name}
                              onChange={e => setFormData(f => ({ ...f, full_name: e.target.value }))}
                              required maxLength={100}
                              placeholder={pick(lang, 'Your full name', 'Votre nom complet', '请输入您的姓名', 'Il suo nome e cognome', 'Sa tur wu mat')}
                            />
                          </div>
                          <div>
                            <label className="label-caps text-muted-foreground text-[0.65rem] block mb-1.5">{dl.institution} *</label>
                            <input
                              className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all"
                              value={formData.institution}
                              onChange={e => setFormData(f => ({ ...f, institution: e.target.value }))}
                              required maxLength={100}
                              placeholder={pick(lang, 'Fund / Bank / Institution', 'Fonds / Banque / Institution', '基金 / 银行 / 机构', 'Fondo / Banca / Istituzione', 'Fond / Bànk / Institisyon')}
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="label-caps text-muted-foreground text-[0.65rem] block mb-1.5">{dl.commitmentRange}</label>
                            <select
                              className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/60"
                              value={formData.commitment_range}
                              onChange={e => setFormData(f => ({ ...f, commitment_range: e.target.value }))}
                            >
                              <option value="">{dl.selectRange}</option>
                              {commitmentRanges.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                          </div>
                          <div className="md:col-span-2">
                            <label className="label-caps text-muted-foreground text-[0.65rem] block mb-1.5">{dl.message} *</label>
                            <textarea
                              className="w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all min-h-[100px] resize-none"
                              value={formData.message}
                              onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                              required maxLength={1000}
                              placeholder={pick(lang, 'Describe your interest, due diligence requirements, or questions for the deal team…', 'Décrivez votre intérêt, vos exigences de due diligence ou vos questions pour l’équipe transaction…', '请描述您的参与意向、尽调需求或希望与项目团队沟通的问题…', 'Descriva il suo interesse, i requisiti di due diligence o le domande per il team dell’operazione…', 'Wax sa bëgg-bëgg, li nga soxla ci due diligence, walla say laaj ci ekip bu njaay gi…')}
                            />
                          </div>
                        </div>
                        {formError && (
                          <p className="text-xs text-destructive flex items-center gap-1.5">
                            <AlertTriangle size={11} /> {formError}
                          </p>
                        )}
                        <div className="flex items-center justify-between pt-1">
                          <p className="text-xs text-muted-foreground">{dl.confidential}</p>
                          <button
                            type="submit"
                            disabled={submitting || !formData.full_name || !formData.institution || !formData.message}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-primary/90 transition-colors disabled:opacity-50"
                          >
                            {submitting ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                            {dl.submitInterest}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </section>
              </ScrollReveal>

              {/* Footer nav */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <Link to="/deal-flow" className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-light transition-colors font-medium">
                  <ArrowLeft size={13} /> {dl.backToPipeline}
                </Link>
                <Link
                  to={`/report/${deal.id}`}
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:text-accent-light transition-colors"
                >
                  <TrendingUp size={13} /> {dl.viewReport}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print suppression */}
      <style>{`@media print { body { display: none !important; } }`}</style>
    </div>
  );
};

export default DealDetail;
