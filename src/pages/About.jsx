import React from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  Target,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  Compass,
  Layers,
  MapPin,
  Trophy
} from 'lucide-react';
import Button from '../components/Button';
import logoBadge from '../assets/logo-badge.png';
import { handleCardSpotlight } from '../utils/cardSpotlight';

export default function About() {
  const values = [
    {
      title: "Data-Driven Strategy",
      desc: "Every decision is backed by data, competitor metrics, and search analytics — not guesswork or generic assumptions.",
      icon: TrendingUp,
      color: "text-brand-vibrant",
      bg: "bg-brand-lavender"
    },
    {
      title: "Transparent Communication",
      desc: "Clear, honest updates at every stage of your campaign. No vanity jargon — only metrics that impact your bank account.",
      icon: HeartHandshake,
      color: "text-brand-pink",
      bg: "bg-brand-lightPink"
    },
    {
      title: "Custom Plans Only",
      desc: "No cookie-cutter templates. Every business in Chennai and worldwide receives a tailor-made digital growth architecture.",
      icon: Sparkles,
      color: "text-brand-royal",
      bg: "bg-brand-lavender"
    },
    {
      title: "Fast & Agile Execution",
      desc: "Our agile team tests, iterates, and executes significantly faster than bureaucratic traditional agencies to capture market share.",
      icon: ShieldCheck,
      color: "text-brand-vibrant",
      bg: "bg-brand-lavender"
    }
  ];

  return (
    <div className="pt-28 pb-24 overflow-hidden">
      {/* Hero Header */}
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
              About Digital Rise Marketing
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Turning Traffic Into{' '}
              <span className="text-gradient-primary">Real Growth.</span>
            </h1>

            <p className="text-lg sm:text-xl text-brand-muted leading-relaxed font-normal">
              We're <strong>Digital Rise Marketing</strong> — a results-driven digital marketing agency based in Chennai, helping businesses turn online traffic into real, measurable growth.
            </p>

            <div className="pt-2 flex items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-royal bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-brand-lavender">
                <MapPin className="w-3.5 h-3.5 text-brand-pink" />
                Chennai, Tamil Nadu, India &bull; Worldwide Services
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction & Key Stats */}
      <section className="py-20 bg-white border-b border-brand-lavender/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual & Stats Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl bg-gradient-to-tr from-brand-lightPink via-brand-lavender to-white p-8 sm:p-10 border border-brand-lavender flex flex-col items-center text-center shadow-soft space-y-6">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-sm border border-brand-lavender/80">
                  <img
                    src={logoBadge}
                    alt="Digital Rise Marketing Identity"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="w-full grid grid-cols-3 gap-2 pt-4 border-t border-brand-lavender/60">
                  <div className="p-2 bg-white rounded-xl border border-brand-lavender/60 shadow-xs">
                    <span className="text-2xl font-extrabold text-brand-royal block">100+</span>
                    <span className="text-[10px] text-brand-muted uppercase font-bold">Clients</span>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-brand-lavender/60 shadow-xs">
                    <span className="text-2xl font-extrabold text-brand-vibrant block">7+</span>
                    <span className="text-[10px] text-brand-muted uppercase font-bold">SEO Sites</span>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-brand-lavender/60 shadow-xs">
                    <span className="text-2xl font-extrabold text-brand-pink block">80%</span>
                    <span className="text-[10px] text-brand-muted uppercase font-bold">Growth</span>
                  </div>
                </div>

                <div className="p-3 bg-white/80 rounded-xl border border-brand-lavender/60 w-full text-xs text-brand-muted text-left flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Ranked #1 on Google for competitive Chennai marketing keywords.</span>
                </div>
              </div>
            </motion.div>

            {/* Narrative Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3 py-1 rounded-full">
                Our Story & Philosophy
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark leading-snug">
                We believe digital marketing isn't about posting more, but targeting smarter.
              </h2>

              <p className="text-brand-muted text-base leading-relaxed">
                With deep expertise in <strong>SEO, SEM, and SMM</strong>, we create marketing strategies that don't just look good — they perform. We believe digital marketing isn't about arbitrary posting, but about targeting smarter, tracking results, and scaling what works.
              </p>

              <p className="text-brand-muted text-base leading-relaxed">
                From ranking websites at the top of Google search to executing high-ROI paid ad campaigns and managing viral social media handling, our team brings relentless analytical focus and creative firepower to every client partner.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-offWhite border border-brand-lavender/70 text-sm font-semibold text-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-brand-vibrant shrink-0" />
                  <span>Google SERP #1 Ranked Expertise</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-offWhite border border-brand-lavender/70 text-sm font-semibold text-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-brand-vibrant shrink-0" />
                  <span>Measurable Lead Generation</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-offWhite border border-brand-lavender/70 text-sm font-semibold text-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-brand-vibrant shrink-0" />
                  <span>Local & Global Campaign Reach</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-offWhite border border-brand-lavender/70 text-sm font-semibold text-brand-dark">
                  <CheckCircle2 className="w-5 h-5 text-brand-vibrant shrink-0" />
                  <span>100% Bespoke Client Solutions</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Skills & Proficiency Breakdown */}
      <section className="py-20 bg-brand-offWhite border-b border-brand-lavender/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3.5 py-1.5 rounded-full">
                Our Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
                Core <span className="text-gradient-primary">Skills</span>
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed">
                We specialize in SEO, Google Ads, social media marketing, content creation, and graphic designing. From ranking websites on Google to managing high-performing ad campaigns — our skills deliver consistent results through data-driven and creative strategies.
              </p>
              <div className="pt-2">
                <Button to="/contact" variant="primary" size="md" icon={ArrowRight}>
                  Let's Work Together
                </Button>
              </div>
            </div>

            <div
              onMouseMove={handleCardSpotlight}
              className="card-modern card-modern-violet card-modern-no-lift lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-brand-lavender/80 shadow-soft space-y-6"
            >
              <div>
                <div className="flex justify-between text-sm font-bold text-brand-dark mb-2">
                  <span>Search Engine Optimization (SEO)</span>
                  <span className="text-brand-vibrant">95%</span>
                </div>
                <div className="w-full bg-brand-lavender h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-primary h-full w-[95%] rounded-full transition-all duration-1000" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-brand-dark mb-2">
                  <span>Search Engine Marketing (Google Ads / SEM)</span>
                  <span className="text-brand-vibrant">90%</span>
                </div>
                <div className="w-full bg-brand-lavender h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-primary h-full w-[90%] rounded-full transition-all duration-1000" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-brand-dark mb-2">
                  <span>Social Media Marketing & Handling</span>
                  <span className="text-brand-vibrant">88%</span>
                </div>
                <div className="w-full bg-brand-lavender h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-primary h-full w-[88%] rounded-full transition-all duration-1000" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-brand-dark mb-2">
                  <span>Graphic Designing & Visual Identity</span>
                  <span className="text-brand-vibrant">85%</span>
                </div>
                <div className="w-full bg-brand-lavender h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-primary h-full w-[85%] rounded-full transition-all duration-1000" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-white border-b border-brand-lavender/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender px-3.5 py-1.5 rounded-full">
              Guiding Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-4">
              Why Businesses Partner With Us
            </h2>
            <p className="text-brand-muted text-base mt-3">
              The foundational standards that shape our client engagements and commercial delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              const themes = ['card-modern-violet', 'card-modern-pink', 'card-modern-blue', 'card-modern-emerald'];
              const cardTheme = themes[idx % themes.length];

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -6 }}
                  onMouseMove={handleCardSpotlight}
                  className={`card-modern ${cardTheme} p-7 rounded-3xl bg-brand-offWhite border border-brand-lavender/70 shadow-xs group`}
                >
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-2xl ${val.bg} ${val.color} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-dark mb-2 group-hover:text-brand-vibrant transition-colors">
                      {val.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Ready to Build a High-Performing Digital Growth Engine?
          </h2>
          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto">
            Get in touch with our team today and let's craft a custom strategy designed for sustainable business results.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Get a Free Strategy Call
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
