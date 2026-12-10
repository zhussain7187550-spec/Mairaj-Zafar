import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, SERVICES } from '../data/portfolioData';
import { BrandLogo } from './SectionBadge';

export const Footer: React.FC = () => {
  // Add verified profile URLs here when ready; empty entries stay hidden.
  const socials = [
    { name: 'LinkedIn', href: '' },
    { name: 'Contra', href: '' },
    { name: 'Behance', href: '' },
    { name: 'Instagram', href: '' },
    { name: 'Facebook', href: '' },
    { name: 'YouTube', href: '' },
  ].filter((social) => Boolean(social.href));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-8 border-t border-amber-500/20 bg-[#07090d]/90 backdrop-blur-md">
      {/* Top gradient highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        {/* Main Multi-Column Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandLogo />

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Helping businesses and individuals build a strong visual presence through creative,
              modern, and purpose-driven graphic and website design.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-amber-500/20 bg-amber-500/[0.06] px-3.5 py-1.5 text-xs font-medium text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </span>
              <span>Available for Freelance Projects</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="text-xs text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-xs text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-xs text-zinc-400 sm:text-sm">
              <li>
                <a
                  href="mailto:mairajadvertising@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-amber-300"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="truncate">mairajadvertising@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+923013336709"
                  className="flex items-center gap-2.5 transition-colors hover:text-amber-300"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>+92 301 3336709</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>

            {socials.length > 0 && (
              <div className="mt-5 flex items-center gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-xs text-zinc-300 transition hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300"
                  >
                    {social.name.slice(0, 2)}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-zinc-400">
            © {new Date().getFullYear()} Build with Mairaj Zafar. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-amber-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-200"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
