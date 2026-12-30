import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Layout } from "@/components/site/Layout";

const Index = lazy(() => import("./pages/Index.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const AboutPage = lazy(() => import("./pages/AboutPage.tsx"));
const GalleryPage = lazy(() => import("./pages/GalleryPage.tsx"));
const ServicesPage = lazy(() => import("./pages/ServicesPage.tsx"));
const ContactPage = lazy(() => import("./pages/ContactPage.tsx"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage.tsx"));

const App = () => (
  <>
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/o-nama" element={<AboutPage />} />
          <Route path="/galerija" element={<GalleryPage />} />
          <Route path="/ponude" element={<ServicesPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="/politika-privatnosti" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </>
);

export default App;
