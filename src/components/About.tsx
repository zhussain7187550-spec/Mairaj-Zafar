import React from 'react';
import { ArrowRight, Briefcase, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionBadge } from './SectionBadge';

interface AboutProps {
  showLearnMore?: boolean;
  onLearnMore?: () => void;
}

export const About: React.FC<AboutProps> = ({ showLearnMore = false, onLearnMore }) => {
  const highlights = [
    { icon: MapPin, label: 'Pakistan' },
    { icon: Briefcase, label: 'Freelancer' },
    { icon: Calendar, label: '3+ Years Experience' },
  ];

  return (
    <section id="about" className="scroll-mt-24 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionBadge className="mb-4">About Me</SectionBadge>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.1rem]">
              A Designer Who Builds
              <span className="mt-0.5 block amber-text-gradient">Memorable Brands</span>
            </h2>
          </div>

          {/* Right Column with subtle left divider */}
          <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-[0.98rem]">
              Hi, I&apos;m Mairaj Zafar, a freelance Graphic &amp; Website Designer from Pakistan. I help
              businesses and individuals build a strong visual presence through creative, modern,
              and purpose-driven design solutions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="inline-flex items-center gap-2.5 text-sm text-zinc-200">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium">{label}</span>
                </div>
              ))}
            </div>

            {showLearnMore && onLearnMore && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onLearnMore}
                  className="btn-amber-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium sm:text-sm"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
