import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Images,
  Layers,
  Maximize2,
  RotateCcw,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS, ProjectGalleryItem, ProjectItem } from '../data/portfolioData';
import { SectionBadge } from './SectionBadge';

interface PortfolioProps {
  onRequestSimilarProject: (projectTitle: string) => void;
  featuredLimit?: number;
  onViewAllProjects?: () => void;
  showFiltersByDefault?: boolean;
}

const CATEGORIES = [
  'All',
  'Logo Design',
  'Brand Identity',
  'Website Design',
  'Social Media',
  'Packaging Design',
  'Print Media',
] as const;

export const Portfolio: React.FC<PortfolioProps> = ({
  onRequestSimilarProject,
  featuredLimit,
  onViewAllProjects,
  showFiltersByDefault = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [showFilters, setShowFilters] = useState(showFiltersByDefault);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  const baseProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.filterCategories
            ? project.filterCategories.includes(selectedCategory)
            : project.category === selectedCategory,
        );

  const filteredProjects =
    typeof featuredLimit === 'number' && selectedCategory === 'All'
      ? baseProjects.slice(0, featuredLimit)
      : baseProjects;

  const { lightboxItems, galleryOffset } = useMemo(() => {
    if (!activeProject) {
      return { lightboxItems: [] as ProjectGalleryItem[], galleryOffset: 0 };
    }
    if (activeProject.gallery && activeProject.gallery.length > 0) {
      const coverAlreadyInGallery = activeProject.gallery.some(
        (item) => item.image === activeProject.image,
      );
      if (coverAlreadyInGallery) {
        return {
          lightboxItems: activeProject.gallery,
          galleryOffset: 0,
        };
      }
      return {
        lightboxItems: [
          { title: `${activeProject.title} — Overview`, image: activeProject.image },
          ...activeProject.gallery,
        ],
        galleryOffset: 1,
      };
    }
    return {
      lightboxItems: [{ title: activeProject.title, image: activeProject.image }],
      galleryOffset: 0,
    };
  }, [activeProject]);

  // Ensure the popup always opens scrolled to the very top
  useEffect(() => {
    if (activeProject && modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }
  }, [activeProject]);

  // Reset zoom whenever switching slides or closing the lightbox
  useEffect(() => {
    setZoomScale(1);
  }, [lightboxIndex]);

  const closeProjectModal = useCallback(() => {
    setLightboxIndex(null);
    setZoomScale(1);
    setActiveProject(null);
  }, []);

  const showPrevImage = useCallback(() => {
    if (lightboxItems.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + lightboxItems.length) % lightboxItems.length,
    );
  }, [lightboxItems.length]);

  const showNextImage = useCallback(() => {
    if (lightboxItems.length <= 1) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % lightboxItems.length));
  }, [lightboxItems.length]);

  const handleZoomIn = useCallback(() => {
    setZoomScale((prev) => Math.min(2.5, Number((prev + 0.5).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomScale((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))));
  }, []);

  const handleToggleZoom = useCallback(() => {
    setZoomScale((prev) => (prev > 1 ? 1 : 1.75));
  }, []);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          closeProjectModal();
        }
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === '+' || e.key === '=') handleZoomIn();
        if (e.key === '-') handleZoomOut();
        if (e.key === '0') setZoomScale(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeProject,
    lightboxIndex,
    closeProjectModal,
    showPrevImage,
    showNextImage,
    handleZoomIn,
    handleZoomOut,
  ]);

  return (
    <section id="portfolio" className="scroll-mt-24 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SectionBadge className="mb-4">Featured Portfolio</SectionBadge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-[2.1rem]">
              Recent Design <span className="amber-text-gradient">Projects</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              if (onViewAllProjects) {
                onViewAllProjects();
              } else {
                setShowFilters((prev) => !prev);
                if (showFilters) setSelectedCategory('All');
              }
            }}
            className="btn-amber-outline inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-medium sm:text-sm"
          >
            <span>
              {onViewAllProjects
                ? 'View All Projects'
                : showFilters
                  ? 'Hide Filters'
                  : 'Filter Projects'}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
          </button>
        </div>

        {/* Optional Interactive Category Filter Pills */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-5 flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border border-amber-500/50 bg-amber-500/15 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                          : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-amber-500/30 hover:text-zinc-200'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Portfolio Grid (1-col mobile, 2-col tablet, 3-col desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onClick={() => {
                setLightboxIndex(null);
                setActiveProject(project);
              }}
              className="card-glass group cursor-pointer overflow-hidden rounded-2xl"
            >
              {/* Card Cover Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10131a]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1016] via-[#0d1016]/25 to-transparent"
                />
              </div>

              {/* Card Footer Info */}
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-semibold text-white transition-colors group-hover:text-amber-300 sm:text-[0.98rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-zinc-400">{project.categoryLine}</p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Popup Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
            onClick={closeProjectModal}
          >
            <motion.div
              ref={modalScrollRef}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="card-glass relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl"
            >
              <button
                type="button"
                aria-label="Close project case study"
                onClick={closeProjectModal}
                className="sticky float-right right-4 top-4 z-20 mr-4 mt-4 cursor-pointer rounded-full border border-white/15 bg-black/75 p-2 text-zinc-300 backdrop-blur-md transition hover:border-amber-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Uncropped Full-Visibility Hero Showcase (no fixed height, no gradient overlay) */}
              <div className="border-b border-white/10 bg-[#090b10] px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-6">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Open ${activeProject.title} in full screen`}
                  className="group relative mx-auto flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0b0e14] p-2 sm:p-3"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-auto w-auto max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-black/75 px-3 py-1 text-[11px] font-medium text-amber-200 opacity-90 backdrop-blur-md transition group-hover:border-amber-400 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-amber-400" />
                    <span>Full Screen</span>
                  </span>
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300">
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 font-medium">
                    {activeProject.category}
                  </span>
                  <span className="text-zinc-400">•</span>
                  <span className="text-zinc-300">{activeProject.client}</span>
                  <span className="text-zinc-400">•</span>
                  <span className="text-zinc-400">{activeProject.year}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {activeProject.summary}
                </p>

                {/* Project Gallery (when project includes multiple mockups) */}
                {activeProject.gallery && activeProject.gallery.length > 0 && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                        <Images className="h-4 w-4 text-amber-400" />
                        <span>Project Gallery</span>
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                          {activeProject.gallery.length} Mockups
                        </span>
                      </h4>
                      <span className="text-xs text-zinc-400">
                        Click any mockup for full-screen zoom &amp; navigation
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                      {activeProject.gallery.map((item, gIdx) => (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => setLightboxIndex(gIdx + galleryOffset)}
                          className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-amber-500/15 bg-[#0a0d13] text-left transition hover:border-amber-500/45 hover:shadow-[0_0_20px_rgba(245,158,11,0.14)]"
                        >
                          <div className="relative flex w-full items-center justify-center bg-[#0c0f16] p-2">
                            <img
                              src={item.image}
                              alt={`${activeProject.title} - ${item.title}`}
                              loading="lazy"
                              decoding="async"
                              className="h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-amber-400/40 bg-black/70 text-amber-300 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                            >
                              <Maximize2 className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2.5">
                            <span className="truncate text-xs font-medium text-zinc-200 transition-colors group-hover:text-amber-300">
                              {String(gIdx + 1).padStart(2, '0')}. {item.title}
                            </span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-amber-400/75 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-amber-400" />
                      Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-zinc-200">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                      Tools Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="btn-amber-outline cursor-pointer rounded-full px-5 py-2 text-xs font-medium"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeProject.title;
                      closeProjectModal();
                      onRequestSimilarProject(title);
                    }}
                    className="btn-amber-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Lightbox Preview with Zoom & Prev/Next Navigation */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && lightboxItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-black/95 p-3 backdrop-blur-md sm:p-5"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar with Title, Zoom Controls, Counter & Close */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d1016]/90 px-4 py-2 sm:rounded-full"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                  {lightboxItems[lightboxIndex].title}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {/* Zoom Controls */}
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={handleZoomOut}
                    disabled={zoomScale <= 1}
                    className="cursor-pointer rounded-full p-1 text-zinc-300 transition hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[3ch] text-center text-[11px] font-medium tabular-nums text-zinc-200">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={handleZoomIn}
                    disabled={zoomScale >= 2.5}
                    className="cursor-pointer rounded-full p-1 text-zinc-300 transition hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  {zoomScale > 1 && (
                    <button
                      type="button"
                      aria-label="Reset zoom"
                      onClick={() => setZoomScale(1)}
                      className="cursor-pointer rounded-full p-1 text-amber-300 transition hover:text-amber-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {lightboxItems.length > 1 && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium tabular-nums text-amber-300">
                    {lightboxIndex + 1} / {lightboxItems.length}
                  </span>
                )}

                <button
                  type="button"
                  aria-label="Close full-screen preview"
                  onClick={() => setLightboxIndex(null)}
                  className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 transition hover:border-amber-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Center Image Stage (no dark gradient overlay, uncropped object-contain + scroll/pan when zoomed) */}
            <div className="relative my-3 flex flex-1 items-center justify-center overflow-hidden">
              {lightboxItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrevImage();
                  }}
                  className="absolute left-1 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-amber-500/40 bg-black/75 text-amber-300 backdrop-blur-md transition hover:border-amber-400 hover:bg-amber-500 hover:text-zinc-950 sm:left-4 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className={`flex max-h-full max-w-full items-center justify-center ${
                  zoomScale > 1 ? 'overflow-auto p-4' : 'overflow-hidden'
                }`}
              >
                <motion.img
                  key={lightboxItems[lightboxIndex].image}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: zoomScale }}
                  transition={{ duration: 0.2 }}
                  src={lightboxItems[lightboxIndex].image}
                  alt={lightboxItems[lightboxIndex].title}
                  onClick={handleToggleZoom}
                  title={zoomScale > 1 ? 'Click to reset zoom' : 'Click to zoom in'}
                  style={{ transformOrigin: 'center center' }}
                  className={`h-auto max-h-[72vh] w-auto max-w-[90vw] rounded-xl object-contain shadow-2xl sm:max-w-[82vw] ${
                    zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              </div>

              {lightboxItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNextImage();
                  }}
                  className="absolute right-1 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-amber-500/40 bg-black/75 text-amber-300 backdrop-blur-md transition hover:border-amber-400 hover:bg-amber-500 hover:text-zinc-950 sm:right-4 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnail Strip */}
            {lightboxItems.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mx-auto flex max-w-full items-center gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#0d1016]/90 p-2"
              >
                {lightboxItems.map((thumb, idx) => {
                  const isCurrent = idx === lightboxIndex;
                  return (
                    <button
                      key={`${thumb.title}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View ${thumb.title}`}
                      className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border bg-[#090b10] p-0.5 transition ${
                        isCurrent
                          ? 'border-amber-400 ring-2 ring-amber-400/30'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb.image}
                        alt={thumb.title}
                        className="h-full w-full rounded object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
