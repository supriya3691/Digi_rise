import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Globe,
  Share2,
  Search,
  Palette,
  Target,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { handleCardSpotlight } from '../utils/cardSpotlight';

const iconMap = {
  TrendingUp,
  Globe,
  Share2,
  Search,
  Palette,
  Target,
};

export default function ServiceCard({ service, index = 0, onSelect }) {
  const IconComponent = iconMap[service.icon] || TrendingUp;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      onMouseMove={handleCardSpotlight}
      className="card-modern card-modern-violet group bg-white rounded-3xl p-8 shadow-soft border border-brand-lavender/70 flex flex-col justify-between"
    >
      {/* Top subtle gradient highlight on hover */}
      <div className="relative z-10">
        <div className="absolute -top-8 -left-8 -right-8 h-1.5 bg-gradient-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon & Index Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-14 h-14 rounded-2xl bg-brand-lavender/70 flex items-center justify-center text-brand-vibrant group-hover:scale-110 group-hover:bg-brand-vibrant group-hover:text-white transition-all duration-300 shadow-xs">
            <IconComponent className="w-7 h-7" />
          </div>
          <span className="text-xs font-mono font-semibold text-brand-muted/70 bg-brand-offWhite px-3 py-1 rounded-full border border-brand-lavender/50">
            0{index + 1}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-vibrant transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-brand-muted leading-relaxed mb-6">
          {service.shortDescription}
        </p>

        {/* Deliverables Bullet List */}
        <div className="space-y-2 mb-8 pt-4 border-t border-brand-lavender/50">
          {service.features.slice(0, 3).map((feature, fIndex) => (
            <div key={fIndex} className="flex items-center text-xs text-brand-dark/80 gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-vibrant shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action / Learn More */}
      <div className="relative z-10 pt-4 border-t border-brand-lavender/40 flex items-center justify-between">
        <Link
          to={`/services#${service.id}`}
          onClick={() => onSelect && onSelect(service)}
          className="inline-flex items-center text-sm font-semibold text-brand-royal group-hover:text-brand-vibrant transition-colors gap-1.5"
        >
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <span className="text-[11px] font-medium text-brand-muted uppercase tracking-wider">
          Full Roadmap
        </span>
      </div>
    </motion.div>
  );
}
