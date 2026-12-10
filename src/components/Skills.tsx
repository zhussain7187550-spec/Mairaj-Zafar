import React from 'react';
import { Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILLS, SkillItem } from '../data/portfolioData';
import { SectionBadge } from './SectionBadge';

const SkillBadgeIcon: React.FC<{ type: SkillItem['badgeType'] }> = ({ type }) => {
  switch (type) {
    case 'ps':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#31a8ff]/45 bg-[#001e36] text-[11px] font-bold text-[#31a8ff]">
          Ps
        </span>
      );
    case 'ai':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#ff9a00]/45 bg-[#330000] text-[11px] font-bold text-[#ff9a00]">
          Ai
        </span>
      );
    case 'elementor':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#92003b]/60 bg-[#2b0818] text-[#ff4d8d]">
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
            <rect x="4" y="4" width="2.5" height="12" rx="0.5" />
            <rect x="8.5" y="4" width="7.5" height="2.4" rx="0.5" />
            <rect x="8.5" y="8.8" width="7.5" height="2.4" rx="0.5" />
            <rect x="8.5" y="13.6" width="7.5" height="2.4" rx="0.5" />
          </svg>
        </span>
      );
    case 'wp':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#3898d4]/45 bg-[#0c2335] text-xs font-bold text-[#3898d4]">
          W
        </span>
      );
    case 'branding':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 text-amber-400">
          <Layers className="h-3.5 w-3.5" />
        </span>
      );
    case 'ui':
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-purple-500/45 bg-[#1e1035] text-[11px] font-bold text-purple-400">
          Ui
        </span>
      );
  }
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="scroll-mt-24 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <SectionBadge className="mb-4">My Skills</SectionBadge>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.1rem]">
              Tools &amp; Expertise
              <span className="mt-0.5 block amber-text-gradient">I Use Daily</span>
            </h2>
          </div>

          {/* Right Column: 2x3 Skills Grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <SkillBadgeIcon type={skill.badgeType} />
                    <span className="font-display text-sm font-semibold text-zinc-100 transition-colors group-hover:text-amber-300">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-zinc-300">
                    {skill.percentage}%
                  </span>
                </div>

                {/* Progress Track */}
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#161a24] ring-1 ring-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 + idx * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
