import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Globe,
  Share2,
  Search,
  Palette,
  Target,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import Button from '../components/Button';
import { servicesData } from '../data/services';
import { handleCardSpotlight } from '../utils/cardSpotlight';

const iconMap = {
  TrendingUp,
  Globe,
  Share2,
  Search,
  Palette,
  Target,
};

export default function Services() {
  const [activeTab, setActiveTab] = useState(servicesData[0].id);

  const selectedService = servicesData.find((s) => s.id === activeTab) || servicesData[0];
  const IconComponent = iconMap[selectedService.icon] || TrendingUp;

  return (
    <div className="pt-28 pb-24 overflow-x-clip">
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
              Specialized Solutions
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Services Designed to Fuel{' '}
              <span className="text-gradient-primary">Digital Supremacy.</span>
            </h1>

            <p className="text-lg sm:text-xl text-brand-muted leading-relaxed font-normal">
              Whether you need an overhaul of your website, a dominant organic search footprint, or high-converting paid traffic, our specialized digital capabilities are engineered to deliver measurable commercial returns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Service Navigator (Tabs) */}
      <section className="py-4 sm:py-5 border-b border-brand-lavender/70 sticky top-20 z-20 backdrop-blur-md bg-white/95 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Service sections" className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {servicesData.map((svc) => {
              const SvcIcon = iconMap[svc.icon] || TrendingUp;
              const isActive = activeTab === svc.id;

              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(svc.id);
                    const el = document.getElementById(svc.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-brand-vibrant/40 ${
                    isActive
                      ? 'bg-gradient-primary text-white shadow-soft scale-[1.02]'
                      : 'bg-brand-offWhite text-brand-dark hover:bg-brand-lavender/70 hover:text-brand-royal border border-brand-lavender/70'
                  }`}
                >
                  <SvcIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{svc.title}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Deep-Dive Service Sections */}
      <section className="py-16 bg-brand-offWhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {servicesData.map((service, index) => {
            const CurrentIcon = iconMap[service.icon] || TrendingUp;
            const isEven = index % 2 === 0;
            const featureThemes = ['card-modern-violet', 'card-modern-pink', 'card-modern-blue'];
            const featureTheme = featureThemes[index % featureThemes.length];

            return (
              <div
                key={service.id}
                id={service.id}
                onMouseMove={handleCardSpotlight}
                className="card-modern card-modern-violet card-modern-no-lift scroll-mt-36 bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-brand-lavender/80 shadow-soft"
              >
                <div className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  {/* Left Column: Description, Features & Benefits */}
                  <div className={`lg:col-span-7 space-y-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-brand-lavender text-brand-vibrant flex items-center justify-center shadow-xs">
                        <CurrentIcon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-muted uppercase bg-brand-offWhite px-3 py-1 rounded-full border border-brand-lavender">
                        Service 0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
                      {service.title}
                    </h2>

                    <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                      {service.fullDescription}
                    </p>

                    {/* What We Provide */}
                    <div className="pt-2">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-vibrant mb-3">
                        What We Provide & Key Deliverables
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-offWhite border border-brand-lavender/60 text-xs font-medium text-brand-dark"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-vibrant shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* How It Helps Businesses */}
                    <div className="pt-2">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-pink mb-3">
                        Direct Business Benefits
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm text-brand-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-pink mt-2 shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Ideal For */}
                    <div className="pt-3 border-t border-brand-lavender/60">
                      <span className="text-xs text-brand-muted">
                        <strong className="text-brand-dark font-semibold">Best Suited For:</strong> {service.idealFor}
                      </span>
                    </div>

                    {/* CTA */}
                    <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                      <Button
                        to={`/contact?service=${service.id}`}
                        variant="primary"
                        size="md"
                        icon={ArrowRight}
                        className="w-full sm:w-auto"
                      >
                        Inquire About {service.title}
                      </Button>
                      <a
                        href={`https://wa.me/919025682637?text=Hello%20Digital%20Rise%20Marketing!%20I%20am%20inquiring%20about%20${encodeURIComponent(service.title)}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-full text-xs font-semibold bg-brand-lavender text-brand-royal hover:bg-brand-vibrant hover:text-white transition-colors"
                      >
                        Quick WhatsApp Inquiry
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Visual Feature Box */}
                  <div className={`lg:col-span-5 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div
                      onMouseMove={handleCardSpotlight}
                      className={`card-modern ${featureTheme} rounded-3xl bg-gradient-to-br from-brand-lightPink via-brand-lavender to-white p-8 border border-brand-lavender/80 shadow-soft`}
                    >
                      <div className="relative z-10">
                      {/* Decorative Badge */}
                      <div className="flex items-center justify-between pb-4 mb-6 border-b border-brand-lavender/60">
                        <span className="text-xs font-semibold text-brand-vibrant">
                          Enterprise Standard
                        </span>
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-white shadow-xs border border-brand-lavender">
                          <span className="text-xs text-brand-muted block mb-1">Execution Architecture</span>
                          <span className="text-sm font-bold text-brand-dark">End-to-End Delivery Lifecycle</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white shadow-xs border border-brand-lavender">
                          <span className="text-xs text-brand-muted block mb-1">Deliverables Package</span>
                          <ul className="text-xs text-brand-dark/90 space-y-1 mt-1">
                            {service.deliverables.slice(0, 3).map((d, dIdx) => (
                              <li key={dIdx} className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-vibrant" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-gradient-primary text-white shadow-soft">
                          <span className="text-xs uppercase tracking-wider font-semibold opacity-90 block">Target Impact</span>
                          <span className="text-base font-extrabold mt-0.5 block">High Conversion & Scalable Growth</span>
                        </div>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Global Services CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3.5 py-1.5 rounded-full">
            Custom Packages Available
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Need a Multi-Service Growth Engine?
          </h2>
          <p className="text-brand-muted text-base sm:text-lg">
            Most of our clients bundle Website Development, SEO, and Paid Advertising for maximum synergy and rapid market penetration. Let's design a custom growth retainer for your goals.
          </p>
          <div className="pt-2">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Request a Custom Strategy Proposal
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
