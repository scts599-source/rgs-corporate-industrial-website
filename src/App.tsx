import { useEffect } from "react";
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ImtexPopup from "./components/ImtexPopup";
import Home from "./pages/Home";
import { ProductDetail, ProductsIndex } from "./pages/ProductPages";
import { CompanyProfile, Leadership, Testimonials, Timeline } from "./pages/AboutPages";
import { Automation, JobProduction, RemanufacturingRetrofitting } from "./pages/ServicePages";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { Certifications, ComponentManufacturing, Exhibition } from "./pages/GalleryPages";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }, [pathname, hash]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy">
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ImtexPopup />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductsIndex />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="products/universal" element={<Navigate to="/products/pwh" replace />} />
          <Route path="about/company-profile" element={<CompanyProfile />} />
          <Route path="about/leadership" element={<Leadership />} />
          <Route path="about/timeline" element={<Timeline />} />
          <Route path="about/testimonials" element={<Testimonials />} />
          <Route path="services/reconditioning-retrofitting" element={<RemanufacturingRetrofitting />} />
          <Route path="services/remanufacturing-retrofitting" element={<Navigate to="/services/reconditioning-retrofitting" replace />} />
          <Route path="services/automation" element={<Automation />} />
          <Route path="services/job-production" element={<JobProduction />} />
          <Route path="gallery/exhibition" element={<Exhibition />} />
          <Route path="gallery/certifications" element={<Certifications />} />
          <Route path="gallery/component-manufacturing" element={<ComponentManufacturing />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
