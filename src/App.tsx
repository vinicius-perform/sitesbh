import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import QuemSomos from "./pages/QuemSomos.tsx";
import EncontreMedico from "./pages/EncontreMedico.tsx";
import SejaAssociado from "./pages/SejaAssociado.tsx";
import Legislacao from "./pages/Legislacao.tsx";
import Publicacoes from "./pages/Publicacoes.tsx";
import Eventos from "./pages/Eventos.tsx";
import AreaRestrita from "./pages/AreaRestrita.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/encontre-seu-medico" element={<EncontreMedico />} />
          <Route path="/clube-de-beneficios" element={<SejaAssociado />} />
          <Route path="/seja-associado" element={<SejaAssociado />} />
          <Route path="/legislacao" element={<Legislacao />} />
          <Route path="/publicacoes" element={<Publicacoes />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/area-restrita" element={<AreaRestrita />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
