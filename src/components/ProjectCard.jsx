import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { handleCardSpotlight } from '../utils/cardSpotlight';

export default function ProjectCard({ project, onOpenDetails }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleCardSpotlight}
      className="card-modern card-modern-violet group bg-white rounded-3xl border border-brand-lavender/80 shadow-soft flex flex-col justify-between"
    >
      <div className="relative z-10">
        {/* Real Visual Image Container */}
        <div className="relative aspect-[16/11] w-full bg-brand-dark overflow-hidden border-b border-brand-lavender/50">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-brand-lightPink via-brand-lavender to-white flex items-center justify-center p-6">
              <span className="text-sm font-bold text-brand-royal">{project.title}</span>
            </div>
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

          {/* Client Result Tag */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/95 backdrop-blur-md text-brand-royal shadow-xs border border-brand-lavender/60">
              <Sparkles className="w-3 h-3 text-brand-pink" />
              {project.tag || 'Client Result'}
            </span>
          </div>

          {/* Category Pill on Image */}
          <div className="absolute bottom-4 left-4 z-10">
            <span className="text-xs font-bold text-white px-3 py-1 rounded-full bg-brand-vibrant/90 backdrop-blur-md shadow-xs">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-brand-vibrant uppercase tracking-wider">
              {project.stats?.type || project.category}
            </span>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              {project.stats?.metric || 'Delivered'}
            </span>
          </div>

          <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-vibrant transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-brand-muted leading-relaxed mb-5">
            {project.summary}
          </p>

          {/* Deliverable pills */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.deliverables.slice(0, 3).map((item, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium bg-brand-lavender/50 text-brand-royal px-2.5 py-1 rounded-md border border-brand-lavender/60"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Trigger */}
      <div className="relative z-10 px-6 pb-6 pt-2 border-t border-brand-lavender/40 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onOpenDetails && onOpenDetails(project)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-vibrant hover:text-brand-royal transition-colors focus:outline-none"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <span className="text-[11px] font-medium text-brand-muted">
          Chennai & Global
        </span>
      </div>
    </motion.div>
  );
}
