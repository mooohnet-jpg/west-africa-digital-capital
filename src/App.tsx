import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AuthProvider } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import WhySenegal from "./pages/WhySenegal";
import Sectors from "./pages/Sectors";
import RWADigital from "./pages/RWADigital";
import Partnerships from "./pages/Partnerships";
import Insights from "./pages/Insights";
import Leadership from "./pages/Leadership";
import Login from "./pages/Login";
import DealFlow from "./pages/DealFlow";
import PremiumReport from "./pages/PremiumReport";
import AdminDashboard from "./pages/AdminDashboard";
import DealReport from "./pages/DealReport";
import DealDetail from "./pages/DealDetail";
import AccessRequest from "./pages/AccessRequest";
import ResetPassword from "./pages/ResetPassword";
import Portal from "./pages/Portal";
import RWAModels from "./pages/RWAModels";
import DigitalSettlement from "./pages/DigitalSettlement";
import InvestorDossiers from "./pages/InvestorDossiers";
import PremiumReportsPage from "./pages/PremiumReports";
import ProposalSubmission from "./pages/ProposalSubmission";
import UserProfile from "./pages/UserProfile";
import RWAPdf from "./pages/RWAPdf";
import SolarPdf from "./pages/SolarPdf";
import SeoAudit from "./pages/SeoAudit";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import InstitutionalAccessPage from "./pages/InstitutionalAccessPage";
import Contact from "./pages/Contact";
import Showcase from "./pages/Showcase";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/reset-password' || location.pathname === '/access-request';
  const isReport = location.pathname === '/report' || location.pathname === '/rwa-pdf' || location.pathname === '/solar-pdf' || location.pathname.startsWith('/report/');
  return (
    <>
      <ScrollToTop />
      {!isAuthPage && <Navbar />}
      <main className="w-full max-w-full overflow-x-clip">{children}</main>
      {!isAuthPage && !isReport && <Footer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/why-senegal" element={<WhySenegal />} />
                <Route path="/sectors" element={<Sectors />} />
                <Route path="/rwa-digital" element={<RWADigital />} />
                <Route path="/partnerships" element={<Partnerships />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/leadership" element={<Leadership />} />
                <Route path="/deal-flow" element={<DealFlow />} />
                <Route path="/deals/:id" element={<DealDetail />} />
                <Route path="/report" element={<PremiumReport />} />
                <Route path="/report/:dealId" element={<DealReport />} />
                <Route path="/rwa-pdf" element={<RWAPdf />} />
                <Route path="/solar-pdf" element={<SolarPdf />} />
                <Route path="/seo-audit" element={<SeoAudit />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/portal" element={<Portal />} />
                <Route path="/portal/profile" element={<UserProfile />} />
                <Route path="/portal/rwa-models" element={<RWAModels />} />
                <Route path="/portal/digital-settlement" element={<DigitalSettlement />} />
                <Route path="/portal/investor-dossiers" element={<InvestorDossiers />} />
                <Route path="/portal/premium-reports" element={<PremiumReportsPage />} />
                <Route path="/portal/submit-proposal" element={<ProposalSubmission />} />
                <Route path="/login" element={<Login />} />
                <Route path="/access-request" element={<AccessRequest />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-use" element={<TermsOfUse />} />
                <Route path="/institutional-access" element={<InstitutionalAccessPage />} />
<Route path="/contact" element={<Contact />} />
                <Route path="/showcase" element={<Showcase />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
