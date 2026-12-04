import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import logoBadge from '../assets/logo-badge.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-brand-lavender pt-16 pb-12 overflow-hidden">
      {/* Subtle background glow */}
      <div className="glow-orb-purple w-96 h-96 -bottom-48 -left-48 opacity-40 pointer-events-none" />
      <div className="glow-orb-pink w-96 h-96 -top-48 -right-48 opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-brand-lavender/80">
          {/* Brand Info (col 1-4) */}
          <div className="lg:col-span-4 flex flex-col space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm border border-brand-lavender/80">
                <img
                  src={logoBadge}
                  alt="Digital Rise Marketing Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-brand-dark leading-none">
                  DIGITAL RISE
                </span>
                <span className="text-[11px] tracking-widest text-brand-muted uppercase font-semibold mt-0.5">
                  Marketing
                </span>
              </div>
            </Link>

            <p className="text-brand-muted text-sm leading-relaxed max-w-sm">
              We help ambitious businesses grow, connect with their audience, and generate real results through creative digital marketing strategies and powerful digital experiences.
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-vibrant mb-2">
                Brand Tagline
              </p>
              <p className="text-sm font-medium text-brand-dark italic bg-brand-lavender/40 px-3.5 py-2 rounded-lg inline-block border border-brand-lavender">
                "Rise Above. Reach Further. Grow Digitally."
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.instagram.com/digitalrise.marketing?igsh=NXQydmphN25uMHFu"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-brand-lavender flex items-center justify-center text-brand-royal hover:bg-brand-vibrant hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/61568927412231/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-brand-lavender flex items-center justify-center text-brand-royal hover:bg-brand-vibrant hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (col 5-6) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-brand-muted hover:text-brand-vibrant transition-colors inline-flex items-center gap-1 group">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-brand-muted hover:text-brand-vibrant transition-colors inline-flex items-center gap-1 group">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-brand-muted hover:text-brand-vibrant transition-colors inline-flex items-center gap-1 group">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-brand-muted hover:text-brand-vibrant transition-colors inline-flex items-center gap-1 group">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-brand-muted hover:text-brand-vibrant transition-colors inline-flex items-center gap-1 group">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links (col 7-9) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services#seo" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Search Engine Optimization (SEO)
                </Link>
              </li>
              <li>
                <Link to="/services#sem" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Search Engine Marketing (Google Ads)
                </Link>
              </li>
              <li>
                <Link to="/services#smm" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Social Media Marketing (SMM)
                </Link>
              </li>
              <li>
                <Link to="/services#social-media-handling" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Social Media Handling
                </Link>
              </li>
              <li>
                <Link to="/services#content-creation" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Content Creation & Copywriting
                </Link>
              </li>
              <li>
                <Link to="/services#graphic-designing" className="text-brand-muted hover:text-brand-vibrant transition-colors">
                  Graphic Designing & Creatives
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information (col 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
              Get In Touch
            </h4>
            <p className="text-xs text-brand-muted leading-relaxed">
              Ready to elevate your digital reach? Reach out to start your custom growth roadmap.
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-brand-muted">
                <Mail className="w-4 h-4 text-brand-vibrant shrink-0 mt-0.5" />
                <a href="mailto:Kanimozhli1205@gmail.com" className="hover:text-brand-vibrant transition-colors break-all">
                  Kanimozhli1205@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted">
                <Phone className="w-4 h-4 text-brand-vibrant shrink-0 mt-0.5" />
                <a href="tel:+919025682637" className="hover:text-brand-vibrant transition-colors">
                  +91 90256 82637
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted">
                <MapPin className="w-4 h-4 text-brand-vibrant shrink-0 mt-0.5" />
                <span>Chennai, Tamil Nadu, India &bull; Global Inquiries</span>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href="https://wa.me/919025682637?text=Hello%20Digital%20Rise%20Marketing!%20I%20would%20like%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#25D366]/10 text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-all text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Direct WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <p>
            &copy; {currentYear} Digital Rise Marketing. All rights reserved.
          </p>
          <p className="font-medium text-brand-dark flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Helping Brands Rise in the Digital World.
          </p>
        </div>
      </div>
    </footer>
  );
}
