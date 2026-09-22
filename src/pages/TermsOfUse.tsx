import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import SEOHead from '@/components/SEOHead';

const TermsOfUse = () => {
  const { language } = useLanguage();
  const lang = language === 'wo' ? 'fr' : language;

  const t = lang === 'fr' ? {
    back: 'Retour', title: 'Conditions d\'Utilisation', subtitle: 'Cadre Juridique de la Plateforme', lastUpdated: 'Dernière mise à jour : Février 2026',
    s1: '1. Acceptation des Conditions', s1p: 'En accédant à Senegal Capital Intelligence, vous acceptez ces conditions d\'utilisation. La plateforme est destinée aux investisseurs institutionnels, aux entités souveraines et aux organisations de recherche accréditées.',
    s2: '2. Propriété Intellectuelle', s2p: 'Tout le contenu, analyses, recherches et données publiés sur cette plateforme sont la propriété exclusive de Senegal Capital Intelligence. Toute reproduction, distribution ou utilisation non autorisée est strictement interdite.',
    s3: '3. Avertissement d\'Investissement', s3p: 'Le contenu de cette plateforme est fourni à des fins d\'information et d\'analyse uniquement. Rien dans ce document ne constitue un conseil financier, juridique ou en investissement, ni une sollicitation ou recommandation d\'achat, de vente ou d\'investissement dans un titre ou instrument financier.',
    s4: '4. Confidentialité', s4p: 'Les rapports premium, les analyses de transactions et les dossiers institutionnels sont strictement confidentiels. La redistribution de tout contenu marqué comme restreint ou institutionnel est strictement interdite et peut entraîner la résiliation immédiate de l\'accès.',
    s5: '5. Limitation de Responsabilité', s5p: 'Senegal Capital Intelligence ne sera en aucun cas responsable des décisions d\'investissement prises sur la base des informations fournies sur cette plateforme. Toutes les projections financières et analyses réglementaires sont indicatives.',
    s6: '6. Résiliation', s6p: 'Nous nous réservons le droit de résilier ou de suspendre l\'accès à tout compte qui viole ces conditions d\'utilisation, sans préavis.',
  } : lang === 'zh' ? {
    back: '返回', title: '使用条款', subtitle: '平台法律框架', lastUpdated: '最后更新：2026年2月',
    s1: '1. 接受条款', s1p: '访问Senegal Capital Intelligence即表示您接受这些使用条款。该平台面向机构投资者、主权实体和经认证的研究机构。',
    s2: '2. 知识产权', s2p: '本平台发布的所有内容、分析、研究和数据均为Senegal Capital Intelligence的专有财产。严禁未经授权的复制、分发或使用。',
    s3: '3. 投资免责声明', s3p: '本平台内容仅供信息和分析目的。本文件中的任何内容均不构成财务、法律或投资建议，也不构成购买、出售或投资任何证券或金融工具的要约或推荐。',
    s4: '4. 保密性', s4p: '高级报告、交易分析和机构档案严格保密。严禁再次分发任何标记为受限或机构级的内容，违者可能导致立即终止访问权限。',
    s5: '5. 责任限制', s5p: 'Senegal Capital Intelligence对基于本平台提供的信息做出的任何投资决策概不负责。所有财务预测和监管分析仅供参考。',
    s6: '6. 终止', s6p: '我们保留在不另行通知的情况下终止或暂停任何违反这些使用条款的账户访问权限的权利。',
  } : {
    back: 'Back', title: 'Terms of Use', subtitle: 'Platform Legal Framework', lastUpdated: 'Last updated: February 2026',
    s1: '1. Acceptance of Terms', s1p: 'By accessing Senegal Capital Intelligence, you agree to these terms of use. The platform is intended for institutional investors, sovereign entities, and accredited research organizations.',
    s2: '2. Intellectual Property', s2p: 'All content, analysis, research, and data published on this platform are the exclusive property of Senegal Capital Intelligence. Unauthorized reproduction, distribution, or use is strictly prohibited.',
    s3: '3. Investment Disclaimer', s3p: 'Content on this platform is provided for informational and analytical purposes only. Nothing herein constitutes financial, legal, or investment advice, or a solicitation or recommendation to buy, sell, or invest in any security or financial instrument.',
    s4: '4. Confidentiality', s4p: 'Premium reports, deal analytics, and institutional dossiers are strictly confidential. Redistribution of any content marked as restricted or institutional is strictly prohibited and may result in immediate access termination.',
    s5: '5. Limitation of Liability', s5p: 'Senegal Capital Intelligence shall not be liable for any investment decisions made based on information provided on this platform. All financial projections and regulatory analyses are indicative.',
    s6: '6. Termination', s6p: 'We reserve the right to terminate or suspend access to any account that violates these terms of use, without prior notice.',
  };

  return (
    <div className="min-h-screen pt-16">
      <SEOHead title="Terms of Use — Senegal Capital Intelligence" description="Terms of use governing access to Senegal Capital Intelligence — institutional compliance and platform usage guidelines." />
      <section className="py-20 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sand-400 hover:text-sand-200 text-sm mb-8 transition-colors">
            <ArrowLeft size={14} /> {t.back}
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <FileText size={20} className="text-accent" />
            <span className="label-caps text-accent text-[0.65rem]">{t.subtitle}</span>
          </div>
          <h1 className="display-lg text-sand-50 mb-3">{t.title}</h1>
          <p className="text-sand-500 text-sm">{t.lastUpdated}</p>
        </div>
      </section>
      <div className="container mx-auto px-4 py-12 max-w-3xl space-y-8">
        {[
          { h: t.s1, p: t.s1p },
          { h: t.s2, p: t.s2p },
          { h: t.s3, p: t.s3p },
          { h: t.s4, p: t.s4p },
          { h: t.s5, p: t.s5p },
          { h: t.s6, p: t.s6p },
        ].map(s => (
          <div key={s.h}>
            <h2 className="font-serif text-foreground text-xl font-bold mb-3">{s.h}</h2>
            <p className="text-muted-foreground leading-relaxed">{s.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TermsOfUse;
