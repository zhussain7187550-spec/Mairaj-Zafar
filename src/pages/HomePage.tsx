import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { About } from '../components/About';
import { Hero } from '../components/Hero';
import { Portfolio } from '../components/Portfolio';
import { Process } from '../components/Process';
import { Services } from '../components/Services';
import { Skills } from '../components/Skills';
import { SectionBadge } from '../components/SectionBadge';
import { usePageMeta } from '../hooks/usePageMeta';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  usePageMeta(
    'Build with Mairaj Zafar | Graphic & Website Designer',
    'Portfolio of Mairaj Zafar — Graphic & Website Designer from Pakistan specializing in logos, brand identity, packaging, social media, and modern web design.',
  );

  const handleNavigateSection = (id: string) => {
    const routeMap: Record<string, string> = {
      home: '/',
      about: '/about',
      services: '/services',
      portfolio: '/portfolio',
      contact: '/contact',
    };
    navigate(routeMap[id] ?? '/');
  };

  const handleInquiry = (subject: string) => {
    navigate('/contact', { state: { subject } });
  };

  return (
    <>
      <Hero onNavigate={handleNavigateSection} />

      <About showLearnMore onLearnMore={() => navigate('/about')} />

      <Services
        onSelectServiceForInquiry={(title) => handleInquiry(`${title} Inquiry`)}
        onViewAllServices={() => navigate('/services')}
      />

      <Portfolio
        featuredLimit={3}
        onViewAllProjects={() => navigate('/portfolio')}
        onRequestSimilarProject={(title) => handleInquiry(`Similar to: ${title}`)}
      />

      <Skills />

      <Process />

      {/* Contact Call-to-Action Banner */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="card-glass relative overflow-hidden rounded-3xl p-7 text-center sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl"
            />
            <SectionBadge className="mb-4">Start a Project</SectionBadge>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Have a Project in Mind?{' '}
              <span className="amber-text-gradient">Let&apos;s Work Together</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
              Whether you need a complete brand identity, packaging design, or a high-converting
              website, let&apos;s turn your ideas into something memorable.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="btn-amber-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="btn-amber-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
              >
                <span>Explore Full Portfolio</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
