import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Code2, Pencil, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS, ProcessStep } from '../data/portfolioData';
import { SectionBadge } from './SectionBadge';

const ProcessIcon: React.FC<{ type: ProcessStep['icon'] }> = ({ type }) => {
  const cls = 'h-4 w-4 text-amber-400';
  switch (type) {
    case 'search':
      return <Search className={cls} />;
    case 'pencil':
      return <Pencil className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'check':
      return <CheckCircle2 className={cls} />;
  }
};

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section id="process" className="scroll-mt-24 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <SectionBadge className="mb-4">My Process</SectionBadge>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.1rem]">
              A Simple &amp; Effective
              <span className="mt-0.5 block amber-text-gradient">Design Process</span>
            </h2>
          </div>

          {/* Right 4-Step Flow */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] xl:gap-2">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activeStep === item.step;
                return (
                  <React.Fragment key={item.step}>
                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(item.step)}
                      onMouseEnter={() => setActiveStep(item.step)}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className={`card-glass flex h-full cursor-pointer flex-col items-start rounded-2xl p-4 text-left transition-all ${
                        isActive
                          ? '!border-amber-500/55 shadow-[0_0_24px_rgba(245,158,11,0.16)]'
                          : ''
                      }`}
                    >
                      <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10">
                        <ProcessIcon type={item.icon} />
                      </div>

                      <h3 className="font-display text-sm font-semibold text-white">
                        {item.step}. {item.title}
                      </h3>

                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </motion.button>

                    {idx < PROCESS_STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden items-center justify-center text-amber-500/65 xl:flex"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
