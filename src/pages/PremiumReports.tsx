import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, FileText, Download, Loader2, Shield, Lock } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import ScrollReveal from '@/components/ScrollReveal';

interface DocItem {
  id: string;
  name: string;
  description: string | null;
  file_path: string;
  file_type: string;
  file_size: number | null;
  deal_id: string;
  created_at: string;
}

const PremiumReports = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<DocItem[]>([]);
  const [verificationStatus, setVerificationStatus] = useState<string>('pending');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate('/login');
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      const [docsRes, profileRes] = await Promise.all([
        supabase.from('deal_documents').select('*').order('created_at', { ascending: false }),
        supabase.from('profiles').select('verification_status').eq('user_id', user.id).maybeSingle(),
      ]);
      setDocuments((docsRes.data || []) as DocItem[]);
      setVerificationStatus(profileRes.data?.verification_status || 'pending');
      setLoading(false);
    };
    load();
  }, [user]);

  const handleDownload = async (filePath: string, fileName: string) => {
    const { data } = await supabase.storage.from('deal-documents').createSignedUrl(filePath, 60);
    if (data?.signedUrl) {
      const a = document.createElement('a');
      a.href = data.signedUrl;
      a.download = fileName;
      a.click();
    }
  };

  const isVerified = verificationStatus === 'verified_institutional';

  if (authLoading || !user) return null;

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
            <h1 className="display-lg text-sand-50 mb-3">Premium Reports</h1>
            <p className="text-sand-300 text-sm max-w-2xl leading-relaxed">
              Institutional research reports, deal teasers, term sheets, and sector analysis documents. Access requires verified institutional status.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {!isVerified && (
          <ScrollReveal variant="fade-up">
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-8 flex items-start gap-4">
              <Lock size={20} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-foreground font-semibold mb-1">Verification Required</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Document downloads are available to verified institutional investors. Your verification status is currently: <span className="text-accent font-medium">{verificationStatus}</span>.
                </p>
                <Link to="/access-request" className="text-sm text-accent hover:text-accent-light font-medium transition-colors">
                  Complete verification →
                </Link>
              </div>
            </div>
          </ScrollReveal>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="text-accent animate-spin" />
          </div>
        ) : documents.length === 0 ? (
          <ScrollReveal variant="fade-up">
            <div className="text-center py-20">
              <FileText size={32} className="mx-auto mb-4 text-muted-foreground opacity-30" />
              <p className="text-muted-foreground">No reports available yet. Check back soon.</p>
            </div>
          </ScrollReveal>
        ) : (
          <div className="space-y-4">
            {documents.map((doc, i) => (
              <ScrollReveal key={doc.id} variant="fade-up" delay={i * 60}>
                <div className="bg-card border border-border rounded-lg p-5 flex items-center gap-4 shadow-card">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                    {doc.description && <p className="text-xs text-muted-foreground mt-0.5 truncate">{doc.description}</p>}
                    <p className="text-[0.6rem] text-muted-foreground mt-1">
                      {doc.file_type} · {new Date(doc.created_at).toLocaleDateString()}
                      {doc.file_size && ` · ${(doc.file_size / 1024).toFixed(0)} KB`}
                    </p>
                  </div>
                  {isVerified ? (
                    <button
                      onClick={() => handleDownload(doc.file_path, doc.name)}
                      className="p-2.5 text-accent hover:text-accent-light transition-colors rounded-lg hover:bg-accent/10"
                    >
                      <Download size={16} />
                    </button>
                  ) : (
                    <Shield size={16} className="text-muted-foreground opacity-40 shrink-0" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PremiumReports;
