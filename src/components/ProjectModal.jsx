import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import Button from './Button';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white w-full max-w-2xl rounded-3xl shadow-hover border border-brand-lavender overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-lightPink via-brand-lavender to-white border-b border-brand-lavender/60 flex items-start justify-between relative">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white text-brand-vibrant shadow-xs border border-brand-lavender/60">
                  <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
                  {project.tag || 'Client Result'}
                </span>
                <span className="text-xs font-mono font-medium text-brand-muted uppercase">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/80 hover:bg-white text-brand-dark hover:text-brand-vibrant shadow-xs transition-colors focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body - Scrollable */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            {/* Real Project Image Showcase */}
            {project.image && (
              <div className="w-full rounded-2xl overflow-hidden border border-brand-lavender shadow-sm max-h-72 bg-brand-dark flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            {/* Verified Case Study Banner */}
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Verified Client Result &bull; Delivered by Digital Rise Marketing in Chennai & worldwide.
              </span>
            </div>

            {/* Overview / Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-brand-offWhite p-5 rounded-2xl border border-brand-lavender/50">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-vibrant mb-2">
                  The Objective & Challenge
                </h4>
                <p className="text-sm text-brand-dark/90 leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="bg-brand-offWhite p-5 rounded-2xl border border-brand-lavender/50">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-pink mb-2">
                  Our Strategic Solution
                </h4>
                <p className="text-sm text-brand-dark/90 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h4 className="text-sm font-bold text-brand-dark mb-3">
                Key Scope & Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-xl bg-white border border-brand-lavender/60 text-xs font-medium text-brand-dark"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-vibrant shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-brand-lavender/30 p-5 rounded-2xl border border-brand-lavender/60">
              <h4 className="text-sm font-bold text-brand-dark mb-3">
                Commercial Results & Impact
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                {project.results.map((res, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-brand-lavender/50 shadow-xs">
                    <p className="text-xs font-bold text-brand-royal">{res}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="p-6 bg-brand-offWhite border-t border-brand-lavender/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-brand-muted text-center sm:text-left">
              Want similar high-caliber execution for your company?
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={onClose}
                className="flex-1 sm:flex-initial"
              >
                Close
              </Button>
              <Button
                to={`/contact?service=${project.categorySlug}`}
                variant="primary"
                size="sm"
                icon={ArrowRight}
                onClick={onClose}
                className="flex-1 sm:flex-initial"
              >
                Get Similar Results
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
