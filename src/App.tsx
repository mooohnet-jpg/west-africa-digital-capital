import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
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
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isLogin = location.pathname === '/login';
  return (
    <>
      {!isLogin && <Navbar />}
      <main>{children}</main>
      {!isLogin && <Footer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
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
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
