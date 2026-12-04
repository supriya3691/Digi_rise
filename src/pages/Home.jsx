import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  TrendingUp,
  Sparkles,
  Compass,
  Lightbulb,
  Award,
  Users,
  CheckCircle2,
  ArrowUpRight,
  BarChart3,
  Zap,
  ShieldCheck,
  Search,
  Target,
  Share2,
  Palette,
  MapPin,
  Maximize2,
  X
} from 'lucide-react';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import TestimonialSlider from '../components/TestimonialSlider';
import FAQ from '../components/FAQ';
import { servicesData } from '../data/services';
import { projectsData, achievementsData } from '../data/projects';
import logoBadge from '../assets/logo-badge.png';
import { handleCardSpotlight } from '../utils/cardSpotlight';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProof, setSelectedProof] = useState(null);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="overflow-hidden">
      {/* ========================================================
          A. HERO SECTION
          ======================================================== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-b from-[#FFF0F7] via-[#F2EDFF]/40 to-brand-offWhite overflow-hidden">
        {/* Ambient Gradient Orbs */}
        <div className="glow-orb-pink w-[500px] h-[500px] -top-32 -left-20 opacity-40 animate-pulse-subtle" />
        <div className="glow-orb-purple w-[600px] h-[600px] -top-40 -right-20 opacity-45" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 text-center lg:text-left space-y-6"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-brand-lavender shadow-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-pink animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-dark flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-pink" />
                  Digital Marketing Agency &bull; Chennai, India
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-dark leading-[1.12]">
                We Make Your{' '}
                <span className="text-gradient-primary">
                  Brand Rise.
                </span>
              </h1>

              {/* Supporting description */}
              <p className="text-lg sm:text-xl text-brand-muted leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                Digital Rise Marketing — turning online traffic into measurable growth through strategic SEO, SEM, SMM, content creation, and graphic design.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  icon={ArrowRight}
                  className="w-full sm:w-auto"
                >
                  Get a Free Strategy Call
                </Button>
                <Button
                  to="/services"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Explore Services
                </Button>
              </div>

              {/* Real Stats in Hero */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-brand-lavender/60 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                <div>
                  <div className="text-3xl font-extrabold text-brand-royal">100+</div>
                  <div className="text-xs text-brand-muted font-medium mt-0.5">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-brand-vibrant">7+</div>
                  <div className="text-xs text-brand-muted font-medium mt-0.5">SEO Websites</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-brand-pink">80%</div>
                  <div className="text-xs text-brand-muted font-medium mt-0.5">Traffic Improved</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              {/* Composition Wrapper */}
              <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
                {/* Abstract 3D purple & pink glowing gradient backplate */}
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-[#ED1688]/20 via-[#712CEB]/25 to-[#4925D6]/20 blur-2xl transform rotate-3" />

                {/* Central Primary Logo & Agency Badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-20 w-52 h-52 sm:w-60 sm:h-60 rounded-3xl bg-white/95 backdrop-blur-xl p-4 shadow-hover border border-brand-lavender flex flex-col items-center justify-center text-center group"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                    <img
                      src={logoBadge}
                      alt="Digital Rise Marketing Official Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-xs font-bold text-brand-dark uppercase tracking-wider mt-2">
                    Digital Rise Marketing
                  </span>
                  <span className="text-[10px] text-brand-vibrant font-semibold tracking-tight">
                    Chennai &bull; SEO &bull; SEM &bull; SMM
                  </span>
                </motion.div>

                {/* Floating Card 1: Google SERP Rank 1 Proof (Top-Right) */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -top-4 -right-4 sm:-right-6 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-soft border border-brand-lavender/80 w-48"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-brand-muted uppercase">Google SERP</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-600">
                      Rank #1
                    </span>
                  </div>
                  <div className="text-xs font-bold text-brand-dark">Top SEM Services in Chennai</div>
                  <div className="w-full bg-brand-lavender/60 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-gradient-primary h-full w-full rounded-full" />
                  </div>
                </motion.div>

                {/* Floating Card 2: Performance Improvement (Bottom-Left) */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-6 -left-4 sm:-left-6 z-30 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-soft border border-brand-lavender/80 w-52"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-brand-vibrant/10 text-brand-vibrant flex items-center justify-center">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-brand-dark">80% Traffic Growth</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">Average Client Uplift</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-brand-muted pt-1 border-t border-brand-lavender/40">
                    <span>Active Clients</span>
                    <span className="font-bold text-brand-royal">100+ Delivered</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CAREER MILESTONES / REAL ACHIEVEMENTS
          ======================================================== */}
      <section className="py-24 bg-brand-offWhite border-y border-brand-lavender/60 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
           <div className="absolute top-20 right-10 w-96 h-96 bg-brand-vibrant/10 rounded-full blur-[100px]" />
           <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-royal/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-4 py-2 rounded-full shadow-sm">
              Career Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-5">
              Our <span className="text-gradient-primary">Achievements</span>
            </h2>
            <p className="text-brand-muted text-base mt-3">
              A snapshot of our website rankings on Google SERP for competitive keywords in Chennai and rapid social growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {achievementsData.map((ach, index) => {
              const themeStyles = {
                blue: {
                  cardTheme: 'card-modern-blue',
                  accentBar: 'from-blue-500 via-indigo-500 to-brand-royal',
                  badge: 'bg-blue-50 text-blue-700 border-blue-200/80',
                  iconBox: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
                  metricPill: 'bg-blue-600 text-white shadow-blue-600/30',
                  statIcon: 'bg-blue-100 text-blue-600',
                  statBadge: 'bg-blue-50 text-blue-700 border-blue-200',
                  titleHover: 'group-hover:text-blue-700',
                  bars: ['bg-blue-300', 'bg-blue-400', 'bg-blue-600']
                },
                purple: {
                  cardTheme: 'card-modern-violet',
                  accentBar: 'from-brand-vibrant via-purple-600 to-brand-royal',
                  badge: 'bg-brand-lavender text-brand-royal border-brand-vibrant/25',
                  iconBox: 'bg-brand-lavender text-brand-vibrant group-hover:bg-brand-vibrant group-hover:text-white',
                  metricPill: 'bg-brand-vibrant text-white shadow-brand-vibrant/30',
                  statIcon: 'bg-brand-lavender text-brand-vibrant',
                  statBadge: 'bg-brand-lavender/70 text-brand-royal border-brand-vibrant/20',
                  titleHover: 'group-hover:text-brand-vibrant',
                  bars: ['bg-purple-300', 'bg-purple-400', 'bg-brand-vibrant']
                },
                pink: {
                  cardTheme: 'card-modern-pink',
                  accentBar: 'from-brand-pink via-rose-500 to-brand-vibrant',
                  badge: 'bg-brand-lightPink text-brand-pink border-brand-pink/25',
                  iconBox: 'bg-brand-lightPink text-brand-pink group-hover:bg-brand-pink group-hover:text-white',
                  metricPill: 'bg-gradient-to-r from-brand-pink to-brand-vibrant text-white shadow-brand-pink/30',
                  statIcon: 'bg-pink-100 text-brand-pink',
                  statBadge: 'bg-brand-lightPink text-brand-pink border-brand-pink/20',
                  titleHover: 'group-hover:text-brand-pink',
                  bars: ['bg-pink-300', 'bg-pink-400', 'bg-brand-pink']
                }
              }[ach.theme || 'blue'];

              const isInstagram = ach.theme === 'pink';

              return (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseMove={handleCardSpotlight}
                  className={`card-modern ${themeStyles.cardTheme} bg-white rounded-3xl border border-brand-lavender shadow-soft flex flex-col group`}
                >
                  {/* Top Accent Line */}
                  <div className={`relative z-10 h-1.5 w-full bg-gradient-to-r ${themeStyles.accentBar}`} />

                  {/* Header */}
                  <div className="relative z-10 p-6 pb-4 flex items-start justify-between gap-3">
                    <div>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-2.5 border ${themeStyles.badge}`}>
                        {ach.badge}
                      </span>
                      <h3 className={`text-lg sm:text-xl font-bold text-brand-dark leading-snug transition-colors ${themeStyles.titleHover}`}>
                        {ach.title}
                      </h3>
                    </div>
                    <div className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${themeStyles.iconBox}`}>
                      {isInstagram ? <TrendingUp className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                    </div>
                  </div>

                  {/* Sleek Full-Bleed Screenshot Viewport */}
                  <div className="relative z-10 px-6 pb-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProof(ach)}
                      className={`w-full text-left relative rounded-2xl overflow-hidden border transition-all duration-300 shadow-sm group/preview focus:outline-none focus:ring-2 focus:ring-brand-vibrant ${
                        ach.isDarkScreenshot
                          ? 'bg-[#1a1a1c] border-gray-800 group-hover:border-brand-vibrant/50'
                          : 'bg-white border-brand-lavender group-hover:border-brand-pink/50'
                      }`}
                      aria-label={`View full proof for ${ach.title}`}
                    >
                      {/* Realistic Browser / App Top Chrome */}
                      <div className={`h-8 px-3 flex items-center justify-between border-b ${
                        ach.isDarkScreenshot ? 'bg-[#252528] border-white/10' : 'bg-gray-50 border-gray-100'
                      }`}>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className={`text-[10px] font-mono truncate max-w-[165px] px-2 py-0.5 rounded ${
                          ach.isDarkScreenshot ? 'bg-black/30 text-gray-300' : 'bg-white text-brand-muted border border-gray-200/70'
                        }`}>
                          {ach.browserLabel}
                        </span>
                        <Maximize2 className={`w-3.5 h-3.5 transition-transform group-hover/preview:scale-110 ${
                          ach.isDarkScreenshot ? 'text-gray-400 group-hover/preview:text-white' : 'text-brand-muted group-hover/preview:text-brand-dark'
                        }`} />
                      </div>

                      {/* Full-width top-cropped screenshot so key headline / metrics fill cleanly */}
                      <div className="relative h-52 w-full overflow-hidden">
                        <img
                          src={ach.image}
                          alt={ach.title}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.03]"
                        />

                        {/* Subtle bottom fade for pill legibility */}
                        <div className={`absolute inset-x-0 bottom-0 h-16 pointer-events-none bg-gradient-to-t ${
                          ach.isDarkScreenshot ? 'from-black/80 via-black/30 to-transparent' : 'from-white/95 via-white/40 to-transparent'
                        }`} />

                        {/* Floating Metric Badge */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md ${themeStyles.metricPill}`}>
                            {ach.metric}
                          </span>
                          <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/75 text-white backdrop-blur-sm opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center gap-1">
                            <Maximize2 className="w-3 h-3" /> Expand Proof
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Content & Stats */}
                  <div className="relative z-10 px-6 pb-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-brand-muted leading-relaxed mb-5">
                        {ach.description}
                      </p>

                      {/* Stat Callout Card */}
                      <div className="bg-brand-offWhite/90 group-hover:bg-white/90 rounded-2xl p-3.5 border border-brand-lavender/70 flex items-center justify-between gap-3 transition-colors">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${themeStyles.statIcon}`}>
                            <BarChart3 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-brand-dark truncate">
                              {ach.statLabel}
                            </div>
                            <div className="text-[11px] text-brand-muted font-medium truncate">
                              {ach.statSub}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${themeStyles.statBadge}`}>
                            {ach.statBadge}
                          </span>
                          <div className="flex gap-0.5 items-end h-5">
                            <div className={`w-1 rounded-t-sm ${themeStyles.bars[0]} h-2`} />
                            <div className={`w-1 rounded-t-sm ${themeStyles.bars[1]} h-3.5`} />
                            <div className={`w-1 rounded-t-sm ${themeStyles.bars[2]} h-5`} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-5 pt-4 border-t border-brand-lavender/50 flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified Result
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProof(ach)}
                        className="text-xs font-semibold text-brand-vibrant hover:text-brand-royal inline-flex items-center gap-1 transition-colors"
                      >
                        <span>View Screenshot</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button to="/contact" variant="primary" size="md" icon={ArrowRight}>
              Hire Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================================
          TESTIMONIALS SECTION (REAL FEEDBACK)
          ======================================================== */}
      <section className="py-24 bg-white border-y border-brand-lavender/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3.5 py-1.5 rounded-full">
              Social Proof
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-4">
              Client <span className="text-gradient-primary">Feedback</span>
            </h2>
            <p className="text-brand-muted text-base sm:text-lg mt-3">
              Hear directly from clients whose digital presence and search visibility we transformed.
            </p>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* ========================================================
          FAQ SECTION (REAL QUESTIONS)
          ======================================================== */}
      <section className="py-24 bg-brand-offWhite relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3.5 py-1.5 rounded-full">
              Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-4">
              F.A.<span className="text-gradient-primary">Q.</span>
            </h2>
            <p className="text-brand-muted text-base sm:text-lg mt-3">
              Clear answers to common questions about our process, services, and how we help brands grow online.
            </p>
          </div>

          <FAQ />

          <div className="text-center mt-12">
            <Button to="/contact" variant="outline" size="md">
              Let's Talk About Your Project
            </Button>
          </div>
        </div>
      </section>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Achievement Proof Lightbox */}
      <AnimatePresence>
        {selectedProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProof(null)}
            className="fixed inset-0 z-50 bg-brand-dark/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-brand-lavender"
            >
              <div className="px-6 py-4 border-b border-brand-lavender/70 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-vibrant">
                    {selectedProof.badge}
                  </span>
                  <h4 className="text-lg font-bold text-brand-dark leading-snug">
                    {selectedProof.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProof(null)}
                  className="w-9 h-9 rounded-full bg-brand-lavender/70 hover:bg-brand-vibrant hover:text-white text-brand-dark flex items-center justify-center transition-colors shrink-0"
                  aria-label="Close proof preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className={`p-4 sm:p-6 flex items-center justify-center ${
                selectedProof.isDarkScreenshot ? 'bg-[#141416]' : 'bg-brand-offWhite'
              }`}>
                <img
                  src={selectedProof.image}
                  alt={selectedProof.title}
                  className="max-h-[70vh] w-auto rounded-2xl shadow-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
