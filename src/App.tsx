import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquiry = (subjectText: string) => {
    setPrefilledSubject(subjectText);
    navigateTo('contact');
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080a0f] text-zinc-100">
      {/* Ambient Background Layers matching screenshot light streaks & radial amber warmth */}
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
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />

        <main className="flex-1">
          <Hero onNavigate={navigateTo} />
          <About />
          <Services onSelectServiceForInquiry={(title) => handleInquiry(`${title} Inquiry`)} />
          <Portfolio onRequestSimilarProject={(title) => handleInquiry(`Similar to: ${title}`)} />
          <Skills />
          <Process />
          <Contact prefilledSubject={prefilledSubject} />
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </div>
  );
}

export default App;
