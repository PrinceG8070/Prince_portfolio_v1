import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/Header';
import { ContactSection } from './components/ContactSection';
import { TransitionLoader } from './components/TransitionLoader';
import { SmoothScroll } from './components/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { AboutPage } from './pages/AboutPage';
import { LabsPage } from './pages/LabsPage';
import { InquirePage } from './pages/InquirePage';
import { JohnnyPage } from './pages/JohnnyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const navigate = useNavigate();
  const [burst, setBurst] = useState<{
    active: boolean;
    cx: number;
    cy: number;
    rStart: number;
    rEnd: number;
    onComplete: () => void;
  } | null>(null);

  const handleBurstNavigate = (e: React.MouseEvent<HTMLElement>, to: string) => {
    const r = e.currentTarget.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const rStart = Math.max(r.width, r.height) / 2;
    const rEnd = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy),
    ) + 40;

    setBurst({
      active: true,
      cx,
      cy,
      rStart,
      rEnd,
      onComplete: () => navigate(to),
    });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-fg">
      {/* Two vertical architectural rails (DESIGN_SPEC.md) */}
      <div className="rail-line left" aria-hidden="true" />
      <div className="rail-line right" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-signal"
      >
        Skip to content
      </a>

      <ScrollToTop />
      <SmoothScroll />
      <Header onBurstNavigate={handleBurstNavigate} />
      <TransitionLoader burst={burst} onDone={() => setBurst(null)} />

      <main id="main-content" className="relative flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/capabilities" element={<CapabilitiesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/labs" element={<LabsPage />} />
          <Route path="/labs/:slug" element={<LabsPage />} />
          <Route path="/inquire" element={<InquirePage />} />
          <Route path="/johnny" element={<JohnnyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <ContactSection />
    </div>
  );
}
