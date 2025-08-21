import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GetQuote from "./pages/GetQuote";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import PowerProject from "./pages/projects/PowerProject";
import SolarStreetLight from "./pages/projects/SolarStreetLight";
import CCTVCameraInstallation from "./pages/projects/CCTVCameraInstallation";
import RoadConstruction from "./pages/projects/RoadConstruction";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/login" element={<Login />} />
          <Route path="/projects/power-project" element={<PowerProject />} />
          <Route path="/projects/solar-street-light" element={<SolarStreetLight />} />
          <Route path="/projects/cctv-camera-installation" element={<CCTVCameraInstallation />} />
          <Route path="/projects/road-construction" element={<RoadConstruction />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
