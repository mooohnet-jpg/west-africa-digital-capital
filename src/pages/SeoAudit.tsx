import { useState, useMemo } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Check, AlertTriangle, X, Globe, Search, FileText, Code } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const ROUTES = [
  '/', '/why-senegal', '/sectors', '/rwa-digital', '/partnerships', '/insights',
  '/leadership', '/deal-flow', '/login', '/access-request', '/portal',
  '/portal/rwa-models', '/portal/digital-settlement', '/portal/investor-dossiers',
  '/portal/premium-reports', '/portal/submit-proposal', '/portal/profile',
  '/rwa-pdf', '/solar-pdf',
];

const LANGUAGES = ['en', 'fr', 'zh'] as const;

interface AuditResult {
  route: string;
  title: boolean;
  description: boolean;
  hreflang: Record<string, boolean>;
  canonical: boolean;
  h1: boolean;
  crawlable: boolean;
}

const SeoAudit = () => {
  const { language } = useLanguage();
  const lang = language === 'wo' ? 'fr' : language;
  const [filter, setFilter] = useState('all');

  const labels = lang === 'fr'
    ? { title: 'Audit SEO Multilingue', subtitle: 'Couverture hreflang, crawlabilité et balises meta sur toutes les routes et langues.',
        route: 'Route', titleCol: 'Titre', descCol: 'Description', hreflang: 'Hreflang', canonical: 'Canonique', h1: 'H1', crawl: 'Crawlable',
        all: 'Tous', issues: 'Problèmes', passed: 'Réussis', score: 'Score',
        summary: 'Résumé de l\'Audit', totalRoutes: 'Routes Totales', coverage: 'Couverture', issuesFound: 'Problèmes Trouvés' }
    : lang === 'zh'
    ? { title: '多语言SEO审计', subtitle: '所有路由和语言的hreflang覆盖、可抓取性和元标签。',
        route: '路由', titleCol: '标题', descCol: '描述', hreflang: 'Hreflang', canonical: '规范', h1: 'H1', crawl: '可抓取',
        all: '全部', issues: '问题', passed: '通过', score: '得分',
        summary: '审计总结', totalRoutes: '总路由', coverage: '覆盖率', issuesFound: '发现问题' }
    : { title: 'Multilingual SEO Audit', subtitle: 'Hreflang coverage, crawlability, and meta tags across all routes and languages.',
        route: 'Route', titleCol: 'Title', descCol: 'Description', hreflang: 'Hreflang', canonical: 'Canonical', h1: 'H1', crawl: 'Crawlable',
        all: 'All', issues: 'Issues', passed: 'Passed', score: 'Score',
        summary: 'Audit Summary', totalRoutes: 'Total Routes', coverage: 'Coverage', issuesFound: 'Issues Found' };

  // Simulate audit results (in production, this would crawl actual pages)
  const results: AuditResult[] = useMemo(() =>
    ROUTES.map(route => {
      const isPublic = !route.startsWith('/portal') && route !== '/admin';
      const hasTranslation = !['/rwa-pdf', '/solar-pdf'].includes(route);
      return {
        route,
        title: true,
        description: isPublic,
        hreflang: { en: true, fr: hasTranslation, zh: hasTranslation },
        canonical: isPublic,
        h1: true,
        crawlable: isPublic,
      };
    }), []);

  const filtered = filter === 'issues'
    ? results.filter(r => !r.description || !r.canonical || Object.values(r.hreflang).some(v => !v))
    : filter === 'passed'
    ? results.filter(r => r.description && r.canonical && Object.values(r.hreflang).every(v => v))
    : results;

  const totalChecks = results.length * 6;
  const passedChecks = results.reduce((acc, r) => {
    let p = 0;
    if (r.title) p++; if (r.description) p++; if (r.canonical) p++;
    if (r.h1) p++; if (r.crawlable) p++;
    if (Object.values(r.hreflang).every(v => v)) p++;
    return acc + p;
  }, 0);
  const score = Math.round((passedChecks / totalChecks) * 100);
  const issueCount = totalChecks - passedChecks;

  const StatusIcon = ({ ok }: { ok: boolean }) => ok
    ? <Check size={14} className="text-green-500" />
    : <AlertTriangle size={14} className="text-yellow-500" />;

  return (
    <div className="min-h-screen pt-16 bg-background">
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-accent" />
            <span className="label-caps text-accent text-[0.65rem]">SEO DASHBOARD</span>
          </div>
          <h1 className="display-lg text-sand-50 mb-4">{labels.title}</h1>
          <p className="text-sand-300 body-editorial max-w-xl">{labels.subtitle}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Summary Cards */}
          <ScrollReveal variant="fade-up">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-10">
              <div className="data-callout text-center">
                <Globe className="text-primary mx-auto mb-2" size={20} />
                <div className="font-serif text-3xl font-bold text-foreground">{ROUTES.length}</div>
                <p className="text-xs text-muted-foreground">{labels.totalRoutes}</p>
              </div>
              <div className="data-callout text-center">
                <FileText className="text-accent mx-auto mb-2" size={20} />
                <div className="font-serif text-3xl font-bold text-foreground">{LANGUAGES.length}</div>
                <p className="text-xs text-muted-foreground">{lang === 'fr' ? 'Langues' : lang === 'zh' ? '语言' : 'Languages'}</p>
              </div>
              <div className="data-callout text-center">
                <div className={`font-serif text-3xl font-bold ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>{score}%</div>
                <p className="text-xs text-muted-foreground">{labels.score}</p>
              </div>
              <div className="data-callout text-center">
                <AlertTriangle className={`mx-auto mb-2 ${issueCount > 0 ? 'text-yellow-500' : 'text-green-500'}`} size={20} />
                <div className="font-serif text-3xl font-bold text-foreground">{issueCount}</div>
                <p className="text-xs text-muted-foreground">{labels.issuesFound}</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Filters */}
          <div className="flex gap-2 mb-6">
            {['all', 'issues', 'passed'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}>
                {f === 'all' ? labels.all : f === 'issues' ? labels.issues : labels.passed}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left px-4 py-3 text-[0.75rem]">{labels.route}</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">{labels.titleCol}</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">{labels.descCol}</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">EN</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">FR</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">ZH</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">{labels.canonical}</th>
                  <th className="text-center px-3 py-3 text-[0.75rem]">{labels.crawl}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={r.route} className={`border-t border-border ${i % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
                    <td className="px-4 py-2.5 font-mono text-foreground text-[0.75rem]">{r.route}</td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.title} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.description} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.hreflang.en} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.hreflang.fr} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.hreflang.zh} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.canonical} /></td>
                    <td className="text-center px-3 py-2.5"><StatusIcon ok={r.crawlable} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <style>{`@media print { body { display: none !important; } }`}</style>
    </div>
  );
};

export default SeoAudit;
