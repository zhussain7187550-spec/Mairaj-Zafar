import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Gem,
  Layers,
  Monitor,
  PenTool,
  Printer,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES, ServiceItem } from '../data/portfolioData';
import { SectionBadge } from './SectionBadge';

interface ServicesProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
  onViewAllServices?: () => void;
}

const ServiceIcon: React.FC<{ type: ServiceItem['icon'] }> = ({ type }) => {
  const iconClass = 'h-5 w-5 text-amber-400';
  switch (type) {
    case 'pen':
      return <PenTool className={iconClass} />;
    case 'monitor':
      return <Monitor className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'printer':
      return <Printer className={iconClass} />;
    case 'gem':
      return <Gem className={iconClass} />;
  }
};

export const Services: React.FC<ServicesProps> = ({
  onSelectServiceForInquiry,
  onViewAllServices,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section id="services" className="scroll-mt-24 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SectionBadge className="mb-4">My Services</SectionBadge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-[2.1rem]">
              Design Solutions for <span className="amber-text-gradient">Your Brand</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => (onViewAllServices ? onViewAllServices() : setShowAllModal(true))}
            className="btn-amber-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium sm:text-sm"
          >
            <span>View All Services</span>
            <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
          </button>
        </div>

        {/* 5-Card Services Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service, idx) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => setSelectedService(service)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="card-glass group flex h-full cursor-pointer flex-col items-start rounded-2xl p-5 text-left"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 transition-colors group-hover:border-amber-400/50 group-hover:bg-amber-500/15">
                <ServiceIcon type={service.icon} />
              </div>

              <h3 className="font-display text-base font-semibold text-white transition-colors group-hover:text-amber-300">
                {service.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{service.description}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Single Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="card-glass relative w-full max-w-md rounded-2xl p-6"
            >
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15">
                <ServiceIcon type={selectedService.icon} />
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {selectedService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {selectedService.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                <span>Typical Turnaround: {selectedService.timeline}</span>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  What&apos;s Included
                </p>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-zinc-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceForInquiry(title);
                }}
                className="btn-amber-primary mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
              >
                <span>Request {selectedService.title}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All Services Overview Modal */}
      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setShowAllModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="card-glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
            >
              <button
                type="button"
                aria-label="Close services overview"
                onClick={() => setShowAllModal(false)}
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <SectionBadge className="mb-3">Complete Service Catalog</SectionBadge>
              <h3 className="font-display text-2xl font-bold text-white">
                How I Help Brands <span className="amber-text-gradient">Stand Out</span>
              </h3>

              <div className="mt-5 space-y-3">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10">
                        <ServiceIcon type={service.icon} />
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-semibold text-white">
                          {service.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-zinc-400">{service.description}</p>
                        <p className="mt-1.5 text-[11px] text-amber-300/90">
                          {service.deliverables.join(' • ')}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowAllModal(false);
                        onSelectServiceForInquiry(service.title);
                      }}
                      className="btn-amber-outline shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium"
                    >
                      Inquire
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
