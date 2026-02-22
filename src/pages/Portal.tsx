import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle, FileText, MessageSquare, Sparkles, ArrowRight, Loader2, Shield, Download, Layers, Globe, BookOpen } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import ScrollReveal from '@/components/ScrollReveal';

interface Profile {
  full_name: string | null;
  institution: string | null;
  verification_status: string;
  created_at: string;
}

interface Inquiry {
  id: string;
  deal_id: string;
  message: string;
  commitment_range: string | null;
  created_at: string;
  deal_name?: string;
}

interface DocAccess {
  id: string;
  name: string;
  file_path: string;
  file_type: string;
  deal_id: string;
  deal_name?: string;
  created_at: string;
}

const Portal = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [documents, setDocuments] = useState<DocAccess[]>([]);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate('/login');
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      const [profileRes, inquiriesRes, docsRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('user_id', user.id).maybeSingle(),
        supabase.from('deal_inquiries').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('deal_documents').select('*').order('created_at', { ascending: false }).limit(20),
      ]);

      if (profileRes.data) setProfile(profileRes.data as Profile);

      // Enrich inquiries with deal names
      const inqs = (inquiriesRes.data || []) as Inquiry[];
      if (inqs.length > 0) {
        const dealIds = [...new Set(inqs.map(i => i.deal_id))];
        const { data: deals } = await supabase.from('deals').select('id, name').in('id', dealIds);
        const dealMap = new Map((deals || []).map(d => [d.id, d.name]));
        inqs.forEach(i => { i.deal_name = dealMap.get(i.deal_id) || 'Unknown Deal'; });
      }
      setInquiries(inqs);

      // Enrich docs with deal names
      const docs = (docsRes.data || []) as DocAccess[];
      if (docs.length > 0) {
        const dealIds = [...new Set(docs.map(d => d.deal_id))];
        const { data: deals } = await supabase.from('deals').select('id, name').in('id', dealIds);
        const dealMap = new Map((deals || []).map(d => [d.id, d.name]));
        docs.forEach(d => { (d as any).deal_name = dealMap.get((d as any).deal_id) || 'Unknown Deal'; });
      }
      setDocuments(docs);
      setLoading(false);
    };
    load();
  }, [user]);

  // Fetch AI suggestions
  useEffect(() => {
    if (!profile || !user) return;
    const fetchSuggestions = async () => {
      setLoadingSuggestions(true);
      try {
        const { data, error } = await supabase.functions.invoke('ai-portal-suggestions', {
          body: {
            verification_status: profile.verification_status,
            institution: profile.institution,
            inquiry_count: inquiries.length,
            doc_count: documents.length,
          },
        });
        if (!error && data?.suggestions) {
          setAiSuggestions(data.suggestions);
        }
      } catch {
        // Silently fail
      }
      setLoadingSuggestions(false);
    };
    fetchSuggestions();
  }, [profile, inquiries.length, documents.length]);

  const handleDownload = async (filePath: string, fileName: string) => {
    const { data } = await supabase.storage.from('deal-documents').createSignedUrl(filePath, 60);
    if (data?.signedUrl) {
      const a = document.createElement('a');
      a.href = data.signedUrl;
      a.download = fileName;
      a.click();
    }
  };

  const vs = profile?.verification_status;
  const statusConfig = {
    verified_institutional: { icon: CheckCircle2, label: 'Verified Institutional', color: 'text-secondary', bg: 'bg-secondary/10 border-secondary/20' },
    pending: { icon: Clock, label: 'Verification Pending', color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
    rejected: { icon: XCircle, label: 'Access Rejected', color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/20' },
  };
  const status = statusConfig[vs as keyof typeof statusConfig] || statusConfig.pending;
  const StatusIcon = status.icon;

  if (authLoading || !user) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 size={24} className="text-accent animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-16 bg-atlantic-900">
        <div className="container mx-auto px-4">
          <ScrollReveal variant="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-accent" />
              <span className="label-caps text-accent text-[0.65rem]">Investor Portal</span>
            </div>
            <h1 className="display-lg text-sand-50 mb-3">
              Welcome{profile?.full_name ? `, ${profile.full_name}` : ''}
            </h1>
            <p className="text-sand-300 text-sm">{profile?.institution || 'Institutional Partner'}</p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={24} className="text-accent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Verification Status */}
              <ScrollReveal variant="fade-up">
                <div className={`p-6 rounded border ${status.bg}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <StatusIcon size={20} className={status.color} />
                    <h2 className="font-serif text-foreground font-semibold text-lg">{status.label}</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {vs === 'verified_institutional'
                      ? 'You have full access to all institutional deal flow, documents, and research reports.'
                      : vs === 'pending'
                      ? 'Your institutional verification is under review. An administrator will verify your credentials shortly.'
                      : 'Your access request was not approved. Please contact us for more information.'}
                  </p>
                  {vs !== 'verified_institutional' && (
                    <Link to="/access-request" className="inline-flex items-center gap-1.5 mt-3 text-sm text-accent hover:text-accent-light font-medium transition-colors">
                      Update Application <ArrowRight size={12} />
                    </Link>
                  )}
                </div>
              </ScrollReveal>

              {/* Deal Inquiries */}
              <ScrollReveal variant="fade-up" delay={80}>
                <div className="bg-card border border-border rounded shadow-card">
                  <div className="p-5 border-b border-border flex items-center gap-2">
                    <MessageSquare size={16} className="text-primary" />
                    <h2 className="font-serif text-foreground font-semibold">Your Deal Inquiries</h2>
                    <span className="ml-auto label-caps text-[0.6rem] text-muted-foreground">{inquiries.length} submitted</span>
                  </div>
                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                      <MessageSquare size={24} className="mx-auto mb-3 opacity-30" />
                      <p className="text-sm">No inquiries yet.</p>
                      <Link to="/deal-flow" className="text-xs text-accent hover:text-accent-light mt-2 inline-block">Browse Deal Flow →</Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {inquiries.map(inq => (
                        <div key={inq.id} className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-medium text-foreground">{inq.deal_name}</p>
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{inq.message}</p>
                            </div>
                            <div className="text-right shrink-0">
                              {inq.commitment_range && (
                                <span className="label-caps text-[0.55rem] text-accent border border-accent/20 px-2 py-0.5 rounded">{inq.commitment_range}</span>
                              )}
                              <p className="text-[0.6rem] text-muted-foreground mt-1">{new Date(inq.created_at).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>

              {/* Documents */}
              <ScrollReveal variant="fade-up" delay={160}>
                <div className="bg-card border border-border rounded shadow-card">
                  <div className="p-5 border-b border-border flex items-center gap-2">
                    <FileText size={16} className="text-primary" />
                    <h2 className="font-serif text-foreground font-semibold">Available Documents</h2>
                  </div>
                  {documents.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                      <FileText size={24} className="mx-auto mb-3 opacity-30" />
                      <p className="text-sm">No documents available yet.</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {documents.map(doc => (
                        <div key={doc.id} className="p-4 flex items-center gap-3">
                          <div className="w-9 h-9 bg-primary/10 rounded flex items-center justify-center shrink-0">
                            <FileText size={14} className="text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">{(doc as any).deal_name} · {new Date(doc.created_at).toLocaleDateString()}</p>
                          </div>
                          {vs === 'verified_institutional' && (
                            <button onClick={() => handleDownload(doc.file_path, doc.name)} className="p-2 text-accent hover:text-accent-light transition-colors">
                              <Download size={14} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            </div>

            {/* Right column — AI suggestions */}
            <div className="space-y-6">
              <ScrollReveal variant="fade-up" delay={100}>
                <div className="bg-card border border-border rounded shadow-card">
                  <div className="p-5 border-b border-border flex items-center gap-2">
                    <Sparkles size={16} className="text-accent" />
                    <h2 className="font-serif text-foreground font-semibold text-sm">AI-Powered Suggestions</h2>
                  </div>
                  <div className="p-5">
                    {loadingSuggestions ? (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Loader2 size={14} className="animate-spin" />
                        <span>Generating personalized insights…</span>
                      </div>
                    ) : aiSuggestions.length > 0 ? (
                      <ul className="space-y-3">
                        {aiSuggestions.map((s, i) => (
                          <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
                            <Sparkles size={12} className="text-accent shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-muted-foreground">Suggestions will appear based on your activity and profile.</p>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={200}>
                <div className="bg-card border border-border rounded shadow-card p-5">
                  <h3 className="font-serif text-foreground font-semibold text-sm mb-3">Quick Links</h3>
                  <div className="space-y-2">
                    <Link to="/deal-flow" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <Shield size={12} /> Deal Flow Intelligence
                    </Link>
                    <Link to="/portal/rwa-models" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <Layers size={12} /> RWA Structuring Models
                    </Link>
                    <Link to="/portal/digital-settlement" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <Globe size={12} /> Digital Settlement Framework
                    </Link>
                    <Link to="/portal/investor-dossiers" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <BookOpen size={12} /> Investor Dossiers
                    </Link>
                    <Link to="/portal/premium-reports" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <FileText size={12} /> Premium Reports
                    </Link>
                    <Link to="/insights" className="flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors">
                      <ArrowRight size={12} /> Market Insights
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Portal;
