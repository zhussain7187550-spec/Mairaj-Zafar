import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionBadge } from './SectionBadge';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const PakistanFlagIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 16"
    className="h-3.5 w-5 rounded-[2px] shadow-sm ring-1 ring-white/15"
    aria-label="Pakistan Flag"
  >
    <rect width="6" height="16" fill="#ffffff" />
    <rect x="6" width="18" height="16" fill="#01411c" />
    <circle cx="15.2" cy="8" r="4.2" fill="#ffffff" />
    <circle cx="16.4" cy="7.2" r="3.6" fill="#01411c" />
    <polygon
      points="17.2,5.3 17.6,6.5 18.8,6.5 17.8,7.2 18.2,8.4 17.2,7.7 16.2,8.4 16.6,7.2 15.6,6.5 16.8,6.5"
      fill="#ffffff"
    />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section
      id="home"
      className="relative overflow-visible pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10 lg:col-span-7"
        >
          <SectionBadge className="mb-6">
            <span>Creative Designer from Pakistan</span>
            <PakistanFlagIcon />
          </SectionBadge>

          <div className="relative">
            {/* Curved decorative text badge matching screenshot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-0 hidden h-28 w-28 opacity-75 xl:block xl:right-6"
            >
              <svg viewBox="0 0 120 120" className="h-full w-full animate-[spin_28s_linear_infinite]">
                <defs>
                  <path
                    id="heroCurvedText"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="#d4a359"
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="2.4"
                >
                  <textPath href="#heroCurvedText" startOffset="4%">
                    CREATIVE BRAND DESIGN •
                  </textPath>
                </text>
              </svg>
            </div>

            <h1 className="font-display max-w-full break-words pr-2 text-[2.15rem] font-bold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Graphic &amp; Website
              <span className="mt-1 block pb-1 pr-1 amber-text-gradient">Designer</span>
            </h1>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300/90 sm:text-[1.06rem]">
            I create modern brand identities, websites, social media designs, and print designs
            that help businesses stand out and grow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="btn-amber-primary inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <ArrowRight className="h-4 w-4" />
              <span>View Portfolio</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-amber-outline inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium"
            >
              <Mail className="h-4 w-4 text-amber-400" />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        {/* Right Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          {/* Ambient warm glow & subtle vertical streaks behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
          >
            <div className="h-80 w-80 rounded-full bg-amber-500/20 blur-[72px] sm:h-96 sm:w-96" />
          </div>

          {/* Outer luminous ring container */}
          <div className="relative h-72 w-72 sm:h-84 sm:w-84 lg:h-[340px] lg:w-[340px]">
            {/* Glowing Halo Ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full bg-gradient-to-br from-amber-100 via-amber-400 to-amber-700/40 p-[2px] shadow-[0_0_45px_rgba(245,158,11,0.35)]"
            />

            {/* Top-left bright star dot on the ring */}
            <span
              aria-hidden="true"
              className="absolute left-[13%] top-[12%] z-20 h-2.5 w-2.5 rounded-full bg-amber-100 shadow-[0_0_12px_3px_rgba(255,220,140,0.95)]"
            />

            {/* Bottom-right subtle flare dot on the ring */}
            <span
              aria-hidden="true"
              className="absolute bottom-[14%] right-[12%] z-20 h-2 w-2 rounded-full bg-amber-300/90 shadow-[0_0_10px_2px_rgba(245,158,11,0.8)]"
            />

            {/* Portrait image */}
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#10141c] ring-2 ring-[#080a0f]">
              <img
                src="/images/mairaj-zafar-portrait.jpg"
                alt="Mairaj Zafar - Graphic and Website Designer"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Subtle vignette at bottom edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#080a0f]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
