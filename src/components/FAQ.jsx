import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqData } from '../data/faq';

export default function FAQ() {
  const [openId, setOpenId] = useState(1); // First open by default

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {faqData.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'bg-white border-brand-vibrant/40 shadow-soft'
                : 'bg-white/80 border-brand-lavender/80 hover:border-brand-vibrant/30 hover:bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleAccordion(item.id)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-vibrant"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3.5">
                <span className="w-8 h-8 rounded-full bg-brand-lavender flex items-center justify-center text-brand-vibrant font-semibold text-xs shrink-0">
                  {item.id < 10 ? `0${item.id}` : item.id}
                </span>
                <span className="text-base sm:text-lg font-bold text-brand-dark">
                  {item.question}
                </span>
              </div>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isOpen ? 'bg-brand-vibrant text-white' : 'bg-brand-lavender text-brand-royal'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-brand-muted leading-relaxed pl-16 border-t border-brand-lavender/30">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
