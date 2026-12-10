import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, SERVICES } from '../data/portfolioData';
import { BrandLogo } from './SectionBadge';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const socials = [
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.3v8h3.2z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-none stroke-current"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.9 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5.3 19V10h3.1v9H5.3zm5.2 0V10h3v1.3h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8V19h-3.1v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2V19h-3.1z" />
        </svg>
      ),
    },
    {
      name: 'Behance',
      href: 'https://behance.net',
      icon: (
        <span className="font-display text-[11px] font-bold tracking-tight" aria-hidden="true">
          Bē
        </span>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      ),
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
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
            <BrandLogo onClick={() => onNavigate('home')} />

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
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="text-xs text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleLinkClick(e, 'process')}
                  className="text-xs text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
                >
                  Process
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, 'services')}
                    className="text-xs text-zinc-400 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {service.title}
                  </a>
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

            <div className="mt-5 flex items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-300 transition hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-center text-xs text-zinc-400">
            © 2026 Build with Mairaj Zafar. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('home')}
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
