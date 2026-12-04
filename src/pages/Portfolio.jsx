import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowRight, 
  Users,
  ArrowUpRight,
  CheckCircle2,
  TrendingUp,
  Search,
  Globe,
  Target
} from 'lucide-react';
import ProjectModal from '../components/ProjectModal';
import Button from '../components/Button';
import { projectsData } from '../data/projects';
import { handleCardSpotlight } from '../utils/cardSpotlight';

// Custom SVG Component for the official Instagram Logo
const InstagramLogo = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-28 pb-24 overflow-hidden bg-brand-offWhite">
      {/* Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-brand-lightPink via-brand-lavender/40 to-brand-offWhite border-b border-brand-lavender/60">
        <div className="glow-orb-purple w-96 h-96 -top-20 -right-20 opacity-40 pointer-events-none" />
        <div className="glow-orb-pink w-96 h-96 -bottom-20 -left-20 opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-white px-4 py-2 rounded-full border border-brand-lavender shadow-xs">
              Portfolio & Client Results
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Results We've{' '}
              <span className="text-gradient-primary">Delivered.</span>
            </h1>

            <p className="text-lg sm:text-xl text-brand-muted leading-relaxed font-normal">
              A comprehensive showcase of verified digital campaigns, Google SERP #1 rankings, social growth transformations, and custom websites engineered for brands in Chennai and worldwide.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100+ Happy Clients &bull; 80% Average Traffic & Revenue Improvement</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* "Our Clients" Header */}
      <section className="py-12 bg-white border-b border-brand-lavender/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-brand-offWhite border border-brand-lavender shadow-sm mb-4">
            <Users className="w-4 h-4 text-brand-vibrant" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-dark">
              Trusted by Our Clients
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Our <span className="text-gradient-primary">Clients</span>
          </h2>
          <p className="text-brand-muted mt-3 max-w-2xl mx-auto">
            Explore the diverse brands and businesses we've partnered with to scale their digital presence and drive measurable growth.
          </p>
        </div>
      </section>

      {/* Modern Client Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {projectsData.map((project, index) => {
                const isSocial = project.category.includes('Social') || project.category.includes('Branding');
                const cardTheme = isSocial
                  ? 'card-modern-pink'
                  : index % 2 === 0
                    ? 'card-modern-blue'
                    : 'card-modern-violet';

                // Determine Icon based on category
                let CategoryIcon = Globe;
                if (project.category.includes('Social')) CategoryIcon = TrendingUp;
                if (project.category.includes('Marketing')) CategoryIcon = Search;
                if (project.category.includes('Search')) CategoryIcon = Target;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onMouseMove={handleCardSpotlight}
                    className={`card-modern ${cardTheme} bg-white rounded-[2rem] border border-brand-lavender shadow-soft flex flex-col group`}
                  >
                    {/* Top Accent Line */}
                    <div className={`relative z-10 h-1.5 w-full bg-gradient-to-r ${project.accentGradient}`} />

                    {/* Card Header */}
                    <div className="relative z-10 p-8 pb-4 flex items-start justify-between">
                      <div>
                        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full inline-block mb-3 border transition-colors duration-300 ${
                          isSocial
                            ? 'bg-pink-50 text-pink-600 border-pink-100 group-hover:bg-pink-100/80'
                            : 'bg-blue-50 text-blue-700 border-blue-100 group-hover:bg-blue-100/80'
                        }`}>
                          {project.stats.type}
                        </span>
                        <h3 className={`text-xl font-bold text-brand-dark leading-tight pr-4 transition-colors duration-300 ${
                          isSocial ? 'group-hover:text-brand-pink' : 'group-hover:text-brand-vibrant'
                        }`}>
                          {project.title}
                        </h3>
                      </div>
                      <div className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                        isSocial
                          ? 'bg-pink-50 text-pink-500 group-hover:bg-brand-pink group-hover:text-white'
                          : 'bg-blue-50 text-blue-600 group-hover:bg-brand-vibrant group-hover:text-white'
                      }`}>
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Content & Stats */}
                    <div className="relative z-10 px-8 pb-8 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm text-brand-muted leading-relaxed mb-6">
                          {project.summary}
                        </p>

                        {/* Tags / Deliverables */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.deliverables.slice(0, 2).map((item, i) => (
                            <span key={i} className="text-[10px] font-semibold text-brand-muted bg-brand-offWhite group-hover:bg-white/90 px-2.5 py-1 rounded-md border border-brand-lavender/50 transition-colors">
                              {item}
                            </span>
                          ))}
                          {project.deliverables.length > 2 && (
                            <span className="text-[10px] font-semibold text-brand-muted bg-brand-offWhite group-hover:bg-white/90 px-2.5 py-1 rounded-md border border-brand-lavender/50 transition-colors">
                              +{project.deliverables.length - 2} more
                            </span>
                          )}
                        </div>

                        {/* INSTAGRAM LINK BUTTON */}
                        <a 
                          href={project.instagramLink || "https://instagram.com/digitalrisemarketing"} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="w-full py-2.5 rounded-xl bg-white border border-brand-lavender hover:border-brand-pink hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 flex items-center justify-center gap-2 transition-all duration-300 group/btn mb-4 shadow-xs"
                        >
                          {/* Custom Instagram SVG Logo */}
                          <InstagramLogo className="w-4 h-4 text-brand-muted group-hover/btn:text-white transition-colors" />
                          <span className="text-xs font-bold text-brand-dark group-hover/btn:text-white transition-colors">
                            View on Instagram
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-brand-muted group-hover/btn:text-white transition-colors" />
                        </a>
                      </div>

                      {/* Footer */}
                      <div className="mt-2 pt-4 border-t border-brand-lavender/40 flex items-center justify-end">
                        <span className="text-[10px] font-bold text-brand-muted uppercase flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> {project.stats.metric}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Bottom CTA */}
      <section className="py-20 bg-white border-t border-brand-lavender/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Ready to Achieve Similar Growth for Your Business?
          </h2>
          <p className="text-brand-muted text-base sm:text-lg">
            Whether you want to rank #1 on Google for high-intent keywords or scale your Instagram engagement and inquiries, our team is ready.
          </p>
          <div className="pt-2">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Get a Free Strategy Proposal
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}