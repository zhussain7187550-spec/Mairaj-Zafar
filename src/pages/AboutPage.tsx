import React from 'react';
import { About } from '../components/About';
import { Process } from '../components/Process';
import { Skills } from '../components/Skills';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Me | Build with Mairaj Zafar',
    'Learn about Mairaj Zafar — freelance Graphic & Website Designer from Pakistan with 3+ years of experience in brand identity, packaging, and web design.',
  );

  return (
    <div className="pt-4">
      <About />
      <Skills />
      <Process />
    </div>
  );
};
