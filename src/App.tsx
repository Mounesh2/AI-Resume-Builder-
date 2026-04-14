import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { StepPage } from "./pages/rb/StepPage";
import Proof from "./pages/rb/Proof";
import ResumeHome from "./pages/resume/ResumeHome";
import Builder from "./pages/resume/Builder";
import Preview from "./pages/resume/Preview";
import ResumeProof from "./pages/resume/ResumeProof";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ResumeHome />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/proof" element={<ResumeProof />} />
          {/* Build Track routes */}
          <Route path="/rb" element={<Navigate to="/rb/01-problem" replace />} />
          <Route path="/rb/01-problem" element={<StepPage stepNum={1} />} />
          <Route path="/rb/02-market" element={<StepPage stepNum={2} />} />
          <Route path="/rb/03-architecture" element={<StepPage stepNum={3} />} />
          <Route path="/rb/04-hld" element={<StepPage stepNum={4} />} />
          <Route path="/rb/05-lld" element={<StepPage stepNum={5} />} />
          <Route path="/rb/06-build" element={<StepPage stepNum={6} />} />
          <Route path="/rb/07-test" element={<StepPage stepNum={7} />} />
          <Route path="/rb/08-ship" element={<StepPage stepNum={8} />} />
          <Route path="/rb/proof" element={<Proof />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
