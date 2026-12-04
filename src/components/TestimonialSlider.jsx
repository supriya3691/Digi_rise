import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, CheckCircle, ShieldCheck } from 'lucide-react';
import { testimonialsData } from '../data/testimonials';

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const current = testimonialsData[currentIndex];

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Notice Banner */}
      <div className="mb-6 flex items-center justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Authentic Client Reviews &bull; Proven Business Growth</span>
        </div>
      </div>

      <div className="relative bg-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-soft border border-brand-lavender/80 overflow-hidden">
        {/* Decorative Quote Icon Background */}
        <Quote className="absolute -top-4 -right-4 w-32 h-32 text-brand-lavender/40 pointer-events-none select-none" />

        <div className="relative z-10 min-h-[220px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-xs font-semibold text-brand-muted">5.0 Star Rating</span>
                <span className="ml-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  <CheckCircle className="w-3 h-3" />
                  {current.tag}
                </span>
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg sm:text-xl md:text-2xl font-medium text-brand-dark leading-relaxed mb-8">
                "{current.quote}"
              </blockquote>

              {/* Author & Details */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-brand-lavender/60">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-base shadow-xs">
                    {current.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-brand-dark">
                      {current.author}
                    </h4>
                    <p className="text-xs text-brand-muted">
                      {current.role} &bull; <span className="text-brand-vibrant">{current.category}</span>
                    </p>
                  </div>
                </div>

                {current.image && (
                  <div className="max-w-[200px] rounded-xl overflow-hidden border border-brand-lavender shadow-xs bg-brand-offWhite p-1 self-start sm:self-auto">
                    <img
                      src={current.image}
                      alt="Verified WhatsApp Client Feedback"
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-brand-lavender/40">
          {/* Indicators */}
          <div className="flex items-center gap-2">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                  currentIndex === idx ? 'w-8 bg-brand-vibrant' : 'w-2 bg-brand-lavender hover:bg-brand-muted'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="p-2.5 rounded-full bg-brand-lavender/70 hover:bg-brand-vibrant hover:text-white text-brand-royal transition-colors focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="p-2.5 rounded-full bg-brand-lavender/70 hover:bg-brand-vibrant hover:text-white text-brand-royal transition-colors focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
