import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, Check, ArrowLeft, Shield, AlertCircle, Users, Crown, UserMinus, FileText, Upload, Download, CheckCircle2, Clock, XCircle, Loader2, MessageSquare, ChevronDown, ChevronUp, Send, Eye, Mail, Archive, MailOpen } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import ScrollReveal from '@/components/ScrollReveal';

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
  sort_order: number;
}

interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  institution: string | null;
  role: string | null;
  verification_status: 'pending' | 'verified_institutional' | 'rejected';
  created_at: string;
}

interface UserRole {
  user_id: string;
  role: 'admin' | 'user';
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

interface DealInquiry {
  id: string;
  deal_id: string;
  user_id: string;
  full_name: string;
  institution: string;
  message: string;
  commitment_range: string | null;
  created_at: string;
  deal_name?: string;
}

const STAGES: Stage[] = ['Origination', 'Structuring', 'Due Diligence', 'Term Sheet', 'Closing'];
const STATUSES: Status[] = ['Active', 'Monitoring', 'Closed'];
const SECTORS = ['Energy & Gas', 'Ports & Logistics', 'Real Estate', 'Mining', 'Digital Finance', 'Agriculture'];

const emptyDeal: Omit<Deal, 'id'> = {
  name: '', sector: SECTORS[0], country: 'Senegal', stage: 'Origination', status: 'Active',
  capital_requirement: '', target_return: '', timeline: '', tags: [], summary: '', locked: true, sort_order: 0,
};

const STAGE_COLORS: Record<Stage, string> = {
  'Origination': 'bg-muted-foreground/20 text-muted-foreground',
  'Structuring': 'bg-primary/15 text-primary',
  'Due Diligence': 'bg-accent/15 text-accent',
  'Term Sheet': 'bg-secondary/15 text-secondary',
  'Closing': 'bg-emerald-500/15 text-emerald-600',
};

const inputClass = "w-full bg-background border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-all";
const labelClass = "label-caps text-muted-foreground text-[0.65rem] block mb-1.5";

// ──────────── Deal Form ────────────
interface DealFormProps {
  initial?: Deal;
  onSave: (data: Omit<Deal, 'id'>) => Promise<void>;
  onCancel: () => void;
  saving: boolean;
}

const DealForm = ({ initial, onSave, onCancel, saving }: DealFormProps) => {
  const [form, setForm] = useState<Omit<Deal, 'id'>>(initial ? {
    name: initial.name, sector: initial.sector, country: initial.country,
    stage: initial.stage, status: initial.status, capital_requirement: initial.capital_requirement,
    target_return: initial.target_return, timeline: initial.timeline,
    tags: initial.tags, summary: initial.summary, locked: initial.locked, sort_order: initial.sort_order,
  } : { ...emptyDeal });
  const [tagInput, setTagInput] = useState('');
  const set = (k: keyof typeof form, v: unknown) => setForm(f => ({ ...f, [k]: v }));
  const addTag = () => { const t = tagInput.trim(); if (t && !form.tags.includes(t)) set('tags', [...form.tags, t]); setTagInput(''); };
  const removeTag = (tag: string) => set('tags', form.tags.filter(t => t !== tag));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className={labelClass}>Deal Name *</label>
          <input className={inputClass} value={form.name} onChange={e => set('name', e.target.value)} placeholder="Deal name" required />
        </div>
        <div>
          <label className={labelClass}>Sector *</label>
          <select className={inputClass} value={form.sector} onChange={e => set('sector', e.target.value)}>
            {SECTORS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Country / Region *</label>
          <input className={inputClass} value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. Senegal" />
        </div>
        <div>
          <label className={labelClass}>Stage</label>
          <select className={inputClass} value={form.stage} onChange={e => set('stage', e.target.value as Stage)}>
            {STAGES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select className={inputClass} value={form.status} onChange={e => set('status', e.target.value as Status)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Capital Requirement</label>
          <input className={inputClass} value={form.capital_requirement} onChange={e => set('capital_requirement', e.target.value)} placeholder="e.g. $420M" />
        </div>
        <div>
          <label className={labelClass}>Target Return</label>
          <input className={inputClass} value={form.target_return} onChange={e => set('target_return', e.target.value)} placeholder="e.g. 9–12% IRR" />
        </div>
        <div>
          <label className={labelClass}>Timeline</label>
          <input className={inputClass} value={form.timeline} onChange={e => set('timeline', e.target.value)} placeholder="e.g. Q3 2025 close" />
        </div>
        <div>
          <label className={labelClass}>Sort Order</label>
          <input type="number" className={inputClass} value={form.sort_order} onChange={e => set('sort_order', parseInt(e.target.value) || 0)} />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Summary *</label>
          <textarea className={`${inputClass} min-h-[90px] resize-none`} value={form.summary} onChange={e => set('summary', e.target.value)} placeholder="Deal summary" />
        </div>
        <div className="md:col-span-2">
          <label className={labelClass}>Tags</label>
          <div className="flex gap-2 flex-wrap mb-2">
            {form.tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded border border-primary/20">
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-destructive transition-colors"><X size={10} /></button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input className={inputClass} value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Add tag…" onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }} />
            <button type="button" onClick={addTag} className="px-3 py-2 bg-muted border border-border rounded text-xs text-muted-foreground hover:text-foreground transition-colors">Add</button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="locked" checked={form.locked} onChange={e => set('locked', e.target.checked)} className="rounded border-border" />
          <label htmlFor="locked" className="text-sm text-foreground">Locked (requires login to view)</label>
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button
          onClick={() => onSave(form)}
          disabled={saving || !form.name.trim() || !form.summary.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          <Check size={14} />
          {saving ? 'Saving…' : 'Save Deal'}
        </button>
        <button onClick={onCancel} className="px-4 py-2.5 border border-border text-muted-foreground text-sm rounded hover:text-foreground transition-colors">
          Cancel
        </button>
      </div>
    </div>
  );
};

// ──────────── Document Section for Deal Card ────────────
const DealDocSection = ({ dealId, userId }: { dealId: string; userId: string }) => {
  const [docs, setDocs] = useState<DealDocument[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchDocs = async () => {
    const { data } = await supabase.from('deal_documents').select('*').eq('deal_id', dealId).order('created_at', { ascending: true });
    setDocs((data as DealDocument[]) || []);
  };

  useEffect(() => { if (expanded) fetchDocs(); }, [expanded]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const ext = file.name.split('.').pop() || 'pdf';
    const filePath = `${dealId}/${Date.now()}.${ext}`;
    const { error: uploadErr } = await supabase.storage.from('deal-documents').upload(filePath, file);
    if (!uploadErr) {
      await supabase.from('deal_documents').insert({
        deal_id: dealId, name: file.name.replace(/\.[^.]+$/, ''),
        file_path: filePath, file_type: file.type || 'application/pdf',
        file_size: file.size, uploaded_by: userId,
      });
      await fetchDocs();
    }
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleDelete = async (doc: DealDocument) => {
    await supabase.storage.from('deal-documents').remove([doc.file_path]);
    await supabase.from('deal_documents').delete().eq('id', doc.id);
    await fetchDocs();
  };

  const handleDownload = async (doc: DealDocument) => {
    const { data } = await supabase.storage.from('deal-documents').createSignedUrl(doc.file_path, 60);
    if (data?.signedUrl) window.open(data.signedUrl, '_blank');
  };

  return (
    <div className="border-t border-border">
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center gap-2 px-5 py-3 text-xs text-muted-foreground hover:text-foreground transition-colors">
        <FileText size={12} />
        <span className="font-medium">Documents</span>
        <span className="label-caps text-[0.55rem] ml-1">{docs.length > 0 ? `(${docs.length})` : ''}</span>
        <span className="ml-auto">{expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}</span>
      </button>
      {expanded && (
        <div className="px-5 pb-4 space-y-2">
          <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.xls,.xlsx" className="hidden" onChange={handleUpload} />
          {docs.map(doc => (
            <div key={doc.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded text-xs">
              <FileText size={12} className="text-primary shrink-0" />
              <span className="truncate flex-1 text-foreground">{doc.name}</span>
              <span className="text-muted-foreground shrink-0">{doc.file_size ? `${(doc.file_size / 1024).toFixed(0)}KB` : ''}</span>
              <button onClick={() => handleDownload(doc)} className="p-1 text-accent hover:text-accent-light"><Download size={11} /></button>
              <button onClick={() => handleDelete(doc)} className="p-1 text-destructive/60 hover:text-destructive"><Trash2 size={11} /></button>
            </div>
          ))}
          <button onClick={() => fileRef.current?.click()} disabled={uploading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/40 rounded transition-colors disabled:opacity-50">
            {uploading ? <Loader2 size={11} className="animate-spin" /> : <Upload size={11} />}
            {uploading ? 'Uploading…' : 'Upload Document'}
          </button>
        </div>
      )}
    </div>
  );
};

// ──────────── Main Dashboard ────────────
type Tab = 'deals' | 'users' | 'inquiries' | 'proposals' | 'messages';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  category: string;
  message: string;
  status: string;
  created_at: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  deal: 'Deal / Project',
  institutional: 'Institutional',
  general: 'General',
  media: 'Media',
};

const AdminDashboard = () => {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<Tab>('deals');

  // Deals state
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Users state
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [adminIds, setAdminIds] = useState<Set<string>>(new Set());
  const [usersLoading, setUsersLoading] = useState(false);
  const [roleUpdating, setRoleUpdating] = useState<string | null>(null);
  const [verifyUpdating, setVerifyUpdating] = useState<string | null>(null);

  // Inquiries state
  const [inquiries, setInquiries] = useState<DealInquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  // Contact messages state
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [msgFilter, setMsgFilter] = useState<string>('all');

  // Proposals state
  const [proposals, setProposals] = useState<any[]>([]);
  const [proposalsLoading, setProposalsLoading] = useState(false);
  const [proposalFilter, setProposalFilter] = useState<string>('all');
  const [proposalUpdating, setProposalUpdating] = useState<string | null>(null);

  // Redirect if not admin
  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) navigate('/login');
  }, [user, authLoading, isAdmin, navigate]);

  const fetchDeals = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('deals').select('*').order('sort_order', { ascending: true });
    if (error) setError(error.message);
    else setDeals((data as Deal[]) || []);
    setLoading(false);
  };

  useEffect(() => { if (user) fetchDeals(); }, [user]);

  const fetchUsers = async () => {
    setUsersLoading(true);
    const [{ data: profileData }, { data: roleData }] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('user_roles').select('user_id, role').eq('role', 'admin'),
    ]);
    if (profileData) setProfiles(profileData as Profile[]);
    if (roleData) setAdminIds(new Set((roleData as UserRole[]).map(r => r.user_id)));
    setUsersLoading(false);
  };

  useEffect(() => { if (user && tab === 'users') fetchUsers(); }, [user, tab]);

  const fetchInquiries = async () => {
    setInquiriesLoading(true);
    const { data } = await supabase.from('deal_inquiries').select('*').order('created_at', { ascending: false });
    const inqs = (data || []) as DealInquiry[];
    if (inqs.length > 0) {
      const dealIds = [...new Set(inqs.map(i => i.deal_id))];
      const { data: dealData } = await supabase.from('deals').select('id, name').in('id', dealIds);
      const dealMap = new Map((dealData || []).map(d => [d.id, d.name]));
      inqs.forEach(i => { i.deal_name = dealMap.get(i.deal_id) || 'Unknown'; });
    }
    setInquiries(inqs);
    setInquiriesLoading(false);
  };

  useEffect(() => { if (user && tab === 'inquiries') fetchInquiries(); }, [user, tab]);

  const fetchMessages = async () => {
    setMessagesLoading(true);
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
    const msgs = (data || []) as ContactMessage[];
    setMessages(msgs);
    setUnreadCount(msgs.filter(m => m.status === 'unread').length);
    setMessagesLoading(false);
  };

  useEffect(() => { if (user && isAdmin) fetchMessages(); }, [user, isAdmin]);
  useEffect(() => { if (user && tab === 'messages') fetchMessages(); }, [user, tab]);

  const setMessageStatus = async (id: string, status: string) => {
    await supabase.from('contact_messages').update({ status }).eq('id', id);
    setMessages(prev => {
      const next = prev.map(m => m.id === id ? { ...m, status } : m);
      setUnreadCount(next.filter(m => m.status === 'unread').length);
      return next;
    });
  };

  const deleteMessage = async (id: string) => {
    await supabase.from('contact_messages').delete().eq('id', id);
    setMessages(prev => {
      const next = prev.filter(m => m.id !== id);
      setUnreadCount(next.filter(m => m.status === 'unread').length);
      return next;
    });
  };

  const filteredMessages = msgFilter === 'all' ? messages : messages.filter(m => m.status === msgFilter);

  // Deal CRUD
  const handleCreate = async (formData: Omit<Deal, 'id'>) => {
    setSaving(true);
    const { error } = await supabase.from('deals').insert([formData]);
    if (error) setError(error.message);
    else { setEditing(null); await fetchDeals(); }
    setSaving(false);
  };
  const handleUpdate = async (id: string, formData: Omit<Deal, 'id'>) => {
    setSaving(true);
    const { error } = await supabase.from('deals').update(formData).eq('id', id);
    if (error) setError(error.message);
    else { setEditing(null); await fetchDeals(); }
    setSaving(false);
  };
  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('deals').delete().eq('id', id);
    if (error) setError(error.message);
    else { setDeleteConfirm(null); await fetchDeals(); }
  };

  // Role management
  const toggleAdmin = async (userId: string) => {
    if (userId === user?.id) return;
    setRoleUpdating(userId);
    const isCurrentlyAdmin = adminIds.has(userId);
    if (isCurrentlyAdmin) {
      await supabase.from('user_roles').delete().eq('user_id', userId).eq('role', 'admin');
      setAdminIds(prev => { const next = new Set(prev); next.delete(userId); return next; });
    } else {
      await supabase.from('user_roles').insert({ user_id: userId, role: 'admin' });
      setAdminIds(prev => new Set([...prev, userId]));
    }
    setRoleUpdating(null);
  };

  // Verification management
  const updateVerification = async (userId: string, status: 'verified_institutional' | 'pending' | 'rejected') => {
    setVerifyUpdating(userId);
    await supabase.from('profiles').update({ verification_status: status }).eq('user_id', userId);
    setProfiles(prev => prev.map(p => p.user_id === userId ? { ...p, verification_status: status } : p));
    setVerifyUpdating(null);
  };

  // Proposals management
  const fetchProposals = async () => {
    setProposalsLoading(true);
    const { data } = await supabase.from('proposals').select('*').order('created_at', { ascending: false });
    const props = (data || []) as any[];
    if (props.length > 0) {
      const userIds = [...new Set(props.map(p => p.user_id))];
      const { data: profileData } = await supabase.from('profiles').select('user_id, full_name, institution').in('user_id', userIds);
      const profileMap = new Map((profileData || []).map(p => [p.user_id, p]));
      props.forEach(p => {
        const profile = profileMap.get(p.user_id);
        p.user_name = profile?.full_name || 'Unknown';
        p.user_institution = profile?.institution || '';
      });
    }
    setProposals(props);
    setProposalsLoading(false);
  };

  useEffect(() => { if (user && tab === 'proposals') fetchProposals(); }, [user, tab]);

  const updateProposalStatus = async (id: string, status: string) => {
    setProposalUpdating(id);
    await supabase.from('proposals').update({ status: status as any }).eq('id', id);
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    setProposalUpdating(null);
  };

  const filteredProposals = proposalFilter === 'all' ? proposals : proposals.filter(p => p.status === proposalFilter);

  if (authLoading || !user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
    </div>
  );

  const tabs: { key: Tab; label: string; icon: React.ElementType; count?: number }[] = [
    { key: 'deals', label: 'Deals', icon: Shield, count: deals.length },
    { key: 'proposals', label: 'Proposals', icon: Send, count: proposals.filter(p => p.status === 'submitted' || p.status === 'under_review').length || undefined },
    { key: 'users', label: 'User Roles', icon: Users },
    { key: 'inquiries', label: 'Inquiries', icon: MessageSquare, count: inquiries.length || undefined },
    { key: 'messages', label: 'Messages', icon: Mail, count: unreadCount || undefined },
  ];

  return (
    <div className="min-h-screen pt-16 bg-muted/40">
      {/* Header */}
      <div className="bg-atlantic-900 border-b border-sand-200/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <Link to="/deal-flow" className="inline-flex items-center gap-1.5 text-sand-400 hover:text-sand-200 text-xs transition-colors">
                  <ArrowLeft size={12} />
                  Deal Flow
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-accent" />
                <h1 className="font-serif text-sand-50 text-2xl font-bold">Super Admin Dashboard</h1>
              </div>
              <p className="text-sand-400 text-sm mt-1">Manage deals, users, and inquiries</p>
            </div>
            {tab === 'deals' && (
              <button
                onClick={() => setEditing('new')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-atlantic-900 text-sm font-semibold rounded hover:bg-accent-light transition-colors"
              >
                <Plus size={15} />
                Add Deal
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t transition-colors ${
                  tab === t.key
                    ? 'bg-background text-foreground'
                    : 'text-sand-300 hover:text-sand-100 bg-sand-200/5'
                }`}
              >
                <t.icon size={13} />
                {t.label}{t.count !== undefined ? ` (${t.count})` : ''}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded mb-6">
            <AlertCircle size={15} className="text-red-500 shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{error}</p>
            <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-600"><X size={14} /></button>
          </div>
        )}

        {/* ── Deals Tab ── */}
        {tab === 'deals' && (
          <>
            {editing === 'new' && (
              <ScrollReveal variant="fade-up">
                <div className="bg-card border border-border rounded p-6 shadow-card mb-6">
                  <h2 className="font-serif text-foreground text-lg font-semibold mb-5 pb-3 border-b border-border">New Deal</h2>
                  <DealForm onSave={handleCreate} onCancel={() => setEditing(null)} saving={saving} />
                </div>
              </ScrollReveal>
            )}

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : (
              <div className="space-y-4">
                {deals.map((deal, i) => (
                  <ScrollReveal key={deal.id} variant="fade-up" delay={i * 40}>
                    <div className="bg-card border border-border rounded shadow-card overflow-hidden">
                      {editing === deal.id ? (
                        <div className="p-6">
                          <h2 className="font-serif text-foreground text-base font-semibold mb-4 pb-3 border-b border-border">Edit Deal</h2>
                          <DealForm initial={deal} onSave={(data) => handleUpdate(deal.id, data)} onCancel={() => setEditing(null)} saving={saving} />
                        </div>
                      ) : (
                        <>
                          <div className="p-5">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-2">
                                  <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${STAGE_COLORS[deal.stage]}`}>{deal.stage}</span>
                                  <span className="label-caps text-[0.6rem] text-muted-foreground border border-border px-2 py-0.5 rounded">{deal.status}</span>
                                  {deal.locked && <span className="label-caps text-[0.58rem] text-accent border border-accent/30 px-2 py-0.5 rounded">Locked</span>}
                                  <span className="label-caps text-[0.58rem] text-muted-foreground">#{deal.sort_order}</span>
                                </div>
                                <h3 className="font-serif text-foreground font-semibold leading-snug mb-1">{deal.name}</h3>
                                <p className="text-xs text-muted-foreground mb-2">{deal.sector} · {deal.country} · {deal.capital_requirement} · {deal.target_return}</p>
                                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{deal.summary}</p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {deal.tags.map(t => (
                                    <span key={t} className="label-caps text-[0.55rem] border border-border text-muted-foreground px-1.5 py-0.5 rounded">{t}</span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <Link to={`/report/${deal.id}`} className="p-2 text-muted-foreground hover:text-primary transition-colors rounded hover:bg-muted" title="View report">
                                  <ArrowLeft size={15} className="rotate-180" />
                                </Link>
                                <button onClick={() => setEditing(deal.id)} className="p-2 text-muted-foreground hover:text-primary transition-colors rounded hover:bg-muted">
                                  <Pencil size={15} />
                                </button>
                                {deleteConfirm === deal.id ? (
                                  <div className="flex items-center gap-1">
                                    <button onClick={() => handleDelete(deal.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"><Check size={15} /></button>
                                    <button onClick={() => setDeleteConfirm(null)} className="p-2 text-muted-foreground hover:bg-muted rounded transition-colors"><X size={15} /></button>
                                  </div>
                                ) : (
                                  <button onClick={() => setDeleteConfirm(deal.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded hover:bg-muted">
                                    <Trash2 size={15} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                          {/* Inline Document Section */}
                          <DealDocSection dealId={deal.id} userId={user!.id} />
                        </>
                      )}
                    </div>
                  </ScrollReveal>
                ))}
                {deals.length === 0 && !loading && (
                  <div className="text-center py-16 text-muted-foreground">
                    <p className="font-serif text-xl mb-2">No deals yet</p>
                    <button onClick={() => setEditing('new')} className="text-sm text-accent hover:text-accent-light transition-colors">Add your first deal →</button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ── Users Tab ── */}
        {tab === 'users' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-foreground text-lg font-semibold">Platform Users</h2>
                <p className="text-muted-foreground text-sm mt-0.5">Manage roles and institutional verification</p>
              </div>
              <button onClick={fetchUsers} className="text-xs text-accent hover:text-accent-light transition-colors">Refresh</button>
            </div>

            {usersLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : profiles.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Users size={32} className="mx-auto mb-3 opacity-30" />
                <p className="font-serif text-xl">No registered users yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {profiles.map((profile, i) => {
                  const isThisAdmin = adminIds.has(profile.user_id);
                  const isSelf = profile.user_id === user?.id;
                  const isRoleUpdating = roleUpdating === profile.user_id;
                  const isVerifyUpdating = verifyUpdating === profile.user_id;
                  const vs = profile.verification_status;

                  return (
                    <ScrollReveal key={profile.id} variant="fade-up" delay={i * 30}>
                      <div className="bg-card border border-border rounded p-4 shadow-card">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isThisAdmin ? 'bg-accent/20' : 'bg-muted'}`}>
                              {isThisAdmin
                                ? <Crown size={15} className="text-accent" />
                                : <span className="text-xs font-semibold text-muted-foreground">{(profile.full_name || 'U')[0].toUpperCase()}</span>
                              }
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="text-sm font-medium text-foreground truncate">{profile.full_name || 'Unknown User'}</p>
                                {isThisAdmin && <span className="label-caps text-[0.55rem] px-1.5 py-0.5 bg-accent/15 text-accent rounded border border-accent/20">Admin</span>}
                                {isSelf && <span className="label-caps text-[0.55rem] px-1.5 py-0.5 bg-primary/10 text-primary rounded">You</span>}
                                {vs === 'verified_institutional' && (
                                  <span className="label-caps text-[0.55rem] px-1.5 py-0.5 bg-secondary/10 text-secondary rounded border border-secondary/20 flex items-center gap-1">
                                    <CheckCircle2 size={9} /> Verified
                                  </span>
                                )}
                                {vs === 'pending' && (
                                  <span className="label-caps text-[0.55rem] px-1.5 py-0.5 bg-accent/10 text-accent rounded border border-accent/20 flex items-center gap-1">
                                    <Clock size={9} /> Pending
                                  </span>
                                )}
                                {vs === 'rejected' && (
                                  <span className="label-caps text-[0.55rem] px-1.5 py-0.5 bg-destructive/10 text-destructive rounded border border-destructive/20 flex items-center gap-1">
                                    <XCircle size={9} /> Rejected
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground truncate">{profile.institution || 'No institution'} · Joined {new Date(profile.created_at).toLocaleDateString()}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-wrap shrink-0">
                            {!isSelf && (
                              <>
                                {vs !== 'verified_institutional' && (
                                  <button onClick={() => updateVerification(profile.user_id, 'verified_institutional')} disabled={isVerifyUpdating}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-secondary/40 text-secondary hover:bg-secondary/10 rounded transition-colors disabled:opacity-50">
                                    {isVerifyUpdating ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle2 size={10} />} Verify
                                  </button>
                                )}
                                {vs !== 'rejected' && vs !== 'pending' && (
                                  <button onClick={() => updateVerification(profile.user_id, 'rejected')} disabled={isVerifyUpdating}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-destructive/30 text-destructive hover:bg-destructive/10 rounded transition-colors disabled:opacity-50">
                                    {isVerifyUpdating ? <Loader2 size={10} className="animate-spin" /> : <XCircle size={10} />} Reject
                                  </button>
                                )}
                                {vs !== 'pending' && (
                                  <button onClick={() => updateVerification(profile.user_id, 'pending')} disabled={isVerifyUpdating}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-border text-muted-foreground hover:text-foreground rounded transition-colors disabled:opacity-50">
                                    Reset
                                  </button>
                                )}
                                <div className="w-px h-5 bg-border" />
                                <button onClick={() => toggleAdmin(profile.user_id)} disabled={isRoleUpdating}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded border transition-colors disabled:opacity-50 ${isThisAdmin ? 'border-destructive/30 text-destructive hover:bg-destructive/10' : 'border-accent/40 text-accent hover:bg-accent/10'}`}>
                                  {isRoleUpdating ? <Loader2 size={10} className="animate-spin" /> : isThisAdmin ? <><UserMinus size={10} /> Revoke Admin</> : <><Crown size={10} /> Make Admin</>}
                                </button>
                              </>
                            )}
                            {isSelf && <span className="text-xs text-muted-foreground italic">Your account</span>}
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── Contact Messages Tab ── */}
        {tab === 'messages' && (
          <div>
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              <div>
                <h2 className="font-serif text-foreground text-lg font-semibold">Contact Messages</h2>
                <p className="text-muted-foreground text-sm mt-0.5">Private inbox from the public contact page</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {['all', 'unread', 'read', 'archived'].map(f => (
                  <button
                    key={f}
                    onClick={() => setMsgFilter(f)}
                    className={`px-3 py-1.5 text-xs rounded border transition-colors capitalize ${
                      msgFilter === f ? 'border-accent text-accent bg-accent/10' : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {f}
                  </button>
                ))}
                <button onClick={fetchMessages} className="text-xs text-accent hover:text-accent-light transition-colors ml-2">Refresh</button>
              </div>
            </div>

            {messagesLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Mail size={32} className="mx-auto mb-3 opacity-30" />
                <p className="font-serif text-xl">No messages</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredMessages.map((m, i) => (
                  <ScrollReveal key={m.id} variant="fade-up" delay={i * 30}>
                    <div className={`bg-card border rounded shadow-card p-5 ${m.status === 'unread' ? 'border-accent/40' : 'border-border'}`}>
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            {m.status === 'unread' && (
                              <span className="label-caps text-[0.55rem] px-2 py-0.5 rounded bg-accent/15 text-accent">New</span>
                            )}
                            {m.status === 'archived' && (
                              <span className="label-caps text-[0.55rem] px-2 py-0.5 rounded bg-muted text-muted-foreground">Archived</span>
                            )}
                            <span className="label-caps text-[0.6rem] text-muted-foreground border border-border px-2 py-0.5 rounded">
                              {CATEGORY_LABELS[m.category] || m.category}
                            </span>
                            <span className="text-[0.65rem] text-muted-foreground">
                              {new Date(m.created_at).toLocaleString()}
                            </span>
                          </div>
                          <h3 className="font-serif text-foreground font-semibold leading-snug">
                            {m.name}{m.organization ? ` · ${m.organization}` : ''}
                          </h3>
                          <a href={`mailto:${m.email}`} className="text-xs text-accent hover:underline break-all">{m.email}</a>
                          <p className="text-sm text-muted-foreground leading-relaxed mt-2 whitespace-pre-wrap break-words">{m.message}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 flex-wrap">
                          {m.status !== 'read' && (
                            <button onClick={() => setMessageStatus(m.id, 'read')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-primary/40 text-primary hover:bg-primary/10 rounded transition-colors">
                              <MailOpen size={10} /> Mark read
                            </button>
                          )}
                          {m.status !== 'archived' && (
                            <button onClick={() => setMessageStatus(m.id, 'archived')}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-border text-muted-foreground hover:text-foreground rounded transition-colors">
                              <Archive size={10} /> Archive
                            </button>
                          )}
                          <button onClick={() => deleteMessage(m.id)}
                            className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded hover:bg-muted">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Inquiries Tab ── */}
        {tab === 'inquiries' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-foreground text-lg font-semibold">Deal Inquiries</h2>
                <p className="text-muted-foreground text-sm mt-0.5">All interest expressions from platform users</p>
              </div>
              <button onClick={fetchInquiries} className="text-xs text-accent hover:text-accent-light transition-colors">Refresh</button>
            </div>

            {inquiriesLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : inquiries.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
                <p className="font-serif text-xl">No deal inquiries yet</p>
              </div>
            ) : (
              <div className="bg-card border border-border rounded shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Deal</th>
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Name</th>
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Institution</th>
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Commitment</th>
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Message</th>
                        <th className="text-left px-4 py-3 label-caps text-[0.6rem] text-muted-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {inquiries.map(inq => (
                        <tr key={inq.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">{inq.deal_name}</td>
                          <td className="px-4 py-3 text-foreground">{inq.full_name}</td>
                          <td className="px-4 py-3 text-muted-foreground">{inq.institution}</td>
                          <td className="px-4 py-3">
                            {inq.commitment_range ? (
                              <span className="label-caps text-[0.55rem] text-accent border border-accent/20 px-2 py-0.5 rounded">{inq.commitment_range}</span>
                            ) : <span className="text-muted-foreground">—</span>}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground max-w-[250px] truncate">{inq.message}</td>
                          <td className="px-4 py-3 text-muted-foreground whitespace-nowrap text-xs">{new Date(inq.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Proposals Tab ── */}
        {tab === 'proposals' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-serif text-foreground text-lg font-semibold">Submitted Proposals</h2>
                <p className="text-muted-foreground text-sm mt-0.5">Review, approve, or reject deal/tender proposals</p>
              </div>
              <div className="flex items-center gap-3">
                <select value={proposalFilter} onChange={e => setProposalFilter(e.target.value)}
                  className="bg-background border border-border rounded px-3 py-1.5 text-xs text-foreground">
                  <option value="all">All ({proposals.length})</option>
                  <option value="submitted">Submitted ({proposals.filter(p => p.status === 'submitted').length})</option>
                  <option value="under_review">Under Review ({proposals.filter(p => p.status === 'under_review').length})</option>
                  <option value="approved">Approved ({proposals.filter(p => p.status === 'approved').length})</option>
                  <option value="rejected">Rejected ({proposals.filter(p => p.status === 'rejected').length})</option>
                  <option value="draft">Drafts ({proposals.filter(p => p.status === 'draft').length})</option>
                </select>
                <button onClick={fetchProposals} className="text-xs text-accent hover:text-accent-light transition-colors">Refresh</button>
              </div>
            </div>

            {proposalsLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            ) : filteredProposals.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Send size={32} className="mx-auto mb-3 opacity-30" />
                <p className="font-serif text-xl">No proposals {proposalFilter !== 'all' ? `with status "${proposalFilter}"` : 'yet'}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProposals.map((prop, i) => {
                  const statusColors: Record<string, string> = {
                    draft: 'bg-muted-foreground/15 text-muted-foreground',
                    submitted: 'bg-accent/15 text-accent',
                    under_review: 'bg-primary/15 text-primary',
                    approved: 'bg-secondary/15 text-secondary',
                    rejected: 'bg-destructive/15 text-destructive',
                    archived: 'bg-muted-foreground/10 text-muted-foreground',
                  };
                  const isUpdating = proposalUpdating === prop.id;

                  return (
                    <ScrollReveal key={prop.id} variant="fade-up" delay={i * 30}>
                      <div className="bg-card border border-border rounded shadow-card p-5">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className={`label-caps text-[0.6rem] px-2 py-0.5 rounded ${statusColors[prop.status] || ''}`}>
                                {prop.status?.replace('_', ' ')}
                              </span>
                              <span className="label-caps text-[0.6rem] text-muted-foreground border border-border px-2 py-0.5 rounded">{prop.proposal_type}</span>
                              <span className="label-caps text-[0.55rem] text-muted-foreground">{prop.sector}</span>
                            </div>
                            <h3 className="font-serif text-foreground font-semibold leading-snug mb-1">{prop.title}</h3>
                            <p className="text-xs text-muted-foreground mb-1">
                              By <strong>{prop.user_name}</strong> {prop.user_institution ? `· ${prop.user_institution}` : ''} · {prop.country}
                            </p>
                            <p className="text-xs text-muted-foreground line-clamp-2">{prop.summary}</p>
                            {(prop.capital_requirement || prop.target_return || prop.timeline) && (
                              <div className="flex flex-wrap gap-3 mt-2">
                                {prop.capital_requirement && <span className="text-[0.65rem] text-foreground font-medium">💰 {prop.capital_requirement}</span>}
                                {prop.target_return && <span className="text-[0.65rem] text-foreground font-medium">📈 {prop.target_return}</span>}
                                {prop.timeline && <span className="text-[0.65rem] text-muted-foreground">🕐 {prop.timeline}</span>}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0 flex-wrap">
                            {prop.status === 'submitted' && (
                              <button onClick={() => updateProposalStatus(prop.id, 'under_review')} disabled={isUpdating}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-primary/40 text-primary hover:bg-primary/10 rounded transition-colors disabled:opacity-50">
                                {isUpdating ? <Loader2 size={10} className="animate-spin" /> : <Eye size={10} />} Review
                              </button>
                            )}
                            {(prop.status === 'submitted' || prop.status === 'under_review') && (
                              <>
                                <button onClick={() => updateProposalStatus(prop.id, 'approved')} disabled={isUpdating}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-secondary/40 text-secondary hover:bg-secondary/10 rounded transition-colors disabled:opacity-50">
                                  {isUpdating ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle2 size={10} />} Approve
                                </button>
                                <button onClick={() => updateProposalStatus(prop.id, 'rejected')} disabled={isUpdating}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-destructive/30 text-destructive hover:bg-destructive/10 rounded transition-colors disabled:opacity-50">
                                  {isUpdating ? <Loader2 size={10} className="animate-spin" /> : <XCircle size={10} />} Reject
                                </button>
                              </>
                            )}
                            {prop.status === 'approved' && (
                              <button onClick={() => updateProposalStatus(prop.id, 'archived')} disabled={isUpdating}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-border text-muted-foreground hover:text-foreground rounded transition-colors disabled:opacity-50">
                                Archive
                              </button>
                            )}
                          </div>
                        </div>
                        {/* AI Analysis Preview */}
                        {prop.ai_analysis && Object.keys(prop.ai_analysis).length > 0 && prop.ai_analysis.risk_assessment && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <p className="label-caps text-[0.55rem] text-muted-foreground mb-2">AI Risk Assessment</p>
                            <div className="flex flex-wrap gap-3 text-xs">
                              {['political_risk', 'market_risk', 'regulatory_risk', 'execution_risk'].map(key => {
                                const level = prop.ai_analysis?.risk_assessment?.[key];
                                const color = level === 'low' ? 'text-secondary' : level === 'high' ? 'text-destructive' : 'text-accent';
                                return (
                                  <span key={key} className="flex items-center gap-1">
                                    <span className="text-muted-foreground capitalize">{key.replace('_', ' ')}:</span>
                                    <span className={`font-medium ${color}`}>{level || '—'}</span>
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
