import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen overflow-x-clip bg-[#080a0f] text-zinc-100">
        {/* Ambient Background Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-amber-atmosphere"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-16 top-20 z-0 h-[540px] w-56 vertical-light-streaks opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -right-16 top-16 z-0 h-[560px] w-64 vertical-light-streaks opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-16 top-[56%] z-0 h-[420px] w-52 vertical-light-streaks opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -right-16 top-[68%] z-0 h-[420px] w-52 vertical-light-streaks opacity-55"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
