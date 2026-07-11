/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import PageLayout from "./components/layout/PageLayout";
import ScrollToTop from "./components/layout/ScrollToTop";
import PageTransition from "./components/layout/PageTransition";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import ModelingPage from "./pages/ModelingPage";
import AboutPage from "./pages/AboutPage";
import ModelDetailsPage from "./pages/ModelDetailsPage";
import ContactPage from "./pages/ContactPage";
import ImprintPage from "./pages/ImprintPage";
import PrivacyPage from "./pages/PrivacyPage";
import NotFoundPage from "./pages/NotFoundPage";

function AppContent() {
  const location = useLocation();

  return (
    <PageLayout>
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/modeling" element={<ModelingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/modeldaten" element={<ModelDetailsPage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            <Route path="/impressum" element={<ImprintPage />} />
            <Route path="/datenschutz" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </PageLayout>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

