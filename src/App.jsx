import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import VisionMission from "./pages/VisionMission";
import QualityStatement from "./pages/QualityStatement";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Environment from "./pages/Environment";
import WhyRecycle from "./pages/Whyrecycle";
import IndustryUses from "./pages/IndustryUses";
import ContactPage from "./pages/Contact";
import Rubber from "./pages/Rubber";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";

import SteelWire from "./pages/SteelWire";
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/quality-statement" element={<QualityStatement />} />
          <Route path="/products" element={<Products />} />
          <Route
  path="/products/steel-wire"
  element={<SteelWire />}
/>
          <Route path="/rubber" element={<Rubber/>} />
          <Route path="/products/crumb-rubber" element={<Rubber />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/why-recycling" element={<WhyRecycle />} />
          <Route path="/industry-uses" element={<IndustryUses />} />
          <Route path="/industry-use" element={<IndustryUses/>} />
          <Route path="/environment" element={<Environment />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
