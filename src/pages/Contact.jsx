import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
  User,
  Building2,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Check
} from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '../components/SocialIcons';
import confetti from 'canvas-confetti';
import Button from '../components/Button';
import { handleCardSpotlight } from '../utils/cardSpotlight';

const SERVICE_OPTIONS = [
  { id: 'seo', label: 'SEO & Search Rankings', value: 'Search Engine Optimization', icon: '🔍' },
  { id: 'sem', label: 'Google Ads (SEM)', value: 'Search Engine Marketing', icon: '🎯' },
  { id: 'smm', label: 'Social Media Marketing', value: 'Social Media Marketing', icon: '📱' },
  { id: 'handling', label: 'Social Media Handling', value: 'Social Media Handling', icon: '🚀' },
  { id: 'content', label: 'Content Creation', value: 'Content Creation', icon: '✍️' },
  { id: 'design', label: 'Graphic Designing', value: 'Graphic Designing', icon: '🎨' },
  { id: 'strategy', label: 'Full Growth Strategy', value: 'Full-Service Growth Strategy', icon: '⚡' },
];

const FAQS = [
  {
    q: "How fast do you respond to new enquiries?",
    a: "We respond to WhatsApp enquiries within 15–30 minutes during business hours (9:00 AM – 8:00 PM IST). For email submissions, our strategy leads reply within 24 business hours guaranteed."
  },
  {
    q: "Do you work with businesses outside Chennai?",
    a: "Yes! While our headquarters is in Chennai, we partner with businesses across India and internationally. All meetings, strategy sessions, and campaign reporting are conducted seamlessly via Google Meet, Zoom, and WhatsApp."
  },
  {
    q: "How is the project budget finalized?",
    a: "We discuss budget and scope collaboratively during your initial consultation. After analyzing your current metrics and growth objectives, we present transparent, milestone-based options tailored to your exact requirements."
  },
  {
    q: "What should I have prepared for our first consultation?",
    a: "Just a brief idea of your current marketing challenges, target audience, and primary business goals. If you have an active website or social handles, we will perform a preliminary review prior to our call."
  }
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const initialService = (() => {
    if (!preselectedService) return '';
    const mapping = {
      'seo': 'Search Engine Optimization',
      'sem': 'Search Engine Marketing',
      'smm': 'Social Media Marketing',
      'social-media-handling': 'Social Media Handling',
      'content-creation': 'Content Creation',
      'graphic-designing': 'Graphic Designing',
      'digital-marketing': 'Search Engine Marketing',
    };
    return mapping[preselectedService] || preselectedService;
  })();

  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: initialService,
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Please enter your business or company name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact number is required';
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number (at least 7 digits)';
    }

    if (!formData.service) {
      newErrors.service = 'Please select a core service';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please describe your project goals';
    } else if (formData.description.trim().length < 15) {
      newErrors.description = 'Please provide at least 15 characters describing your project';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSelectService = (serviceValue) => {
    setFormData((prev) => ({ ...prev, service: serviceValue }));
    if (errors.service) {
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const messageLines = [
      `*New Project Enquiry - Digital Rise Marketing*`,
      ``,
      `👤 *Full Name:* ${formData.fullName.trim()}`,
      `🏢 *Business Name:* ${formData.businessName.trim()}`,
      `📧 *Email:* ${formData.email.trim()}`,
      `📞 *Phone:* ${formData.phone.trim()}`,
      `🎯 *Service Required:* ${formData.service}`,
      ``,
      `📝 *Project Description & Goals:*`,
      formData.description.trim()
    ].join('\n');

    const whatsappUrl = `https://wa.me/919025682637?text=${encodeURIComponent(messageLines)}`;

    setSubmissionReceipt({
      ...formData,
      whatsappUrl,
      referenceId: `DRM-${Math.floor(100000 + Math.random() * 900000)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    setIsSubmitting(false);
    setIsSuccess(true);

    // Trigger celebratory animation
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#4925D6', '#ED1688', '#712CEB', '#25D366'],
      });
    } catch {
      // gracefully ignore if canvas confetti is blocked
    }

    // Direct synchronous opening of WhatsApp
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!openedWindow || openedWindow.closed || typeof openedWindow.closed === 'undefined') {
      window.location.href = whatsappUrl;
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      service: initialService,
      description: '',
    });
    setIsSuccess(false);
    setSubmissionReceipt(null);
  };

  const whatsappDirectUrl = `https://wa.me/919025682637?text=Hello%20Digital%20Rise%20Marketing!%20I%20have%20an%20inquiry%20regarding%20scaling%20my%20business.`;

  return (
    <div className="pt-24 pb-20 overflow-hidden bg-brand-offWhite">
      {/* Hero Header */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-24 overflow-hidden border-b border-brand-lavender/60">
        <div className="glow-orb-purple w-[32rem] h-[32rem] -top-32 -right-24 opacity-35" />
        <div className="glow-orb-pink w-[28rem] h-[28rem] -bottom-24 -left-20 opacity-30" />

        {/* Subtle decorative grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#4925D6 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            {/* Live Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-lavender shadow-soft">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                Accepting New Projects &bull; Direct Founder Access
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark tracking-tight leading-[1.15]">
              Let's Build Something{' '}
              <span className="text-gradient-primary">Extraordinary.</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-normal max-w-2xl mx-auto">
              Ready to elevate your digital presence and scale qualified revenue? Connect with our team directly on WhatsApp or submit your project details below.
            </p>

            {/* Quick Value Pillars */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-brand-dark">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-lightPink text-brand-pink border border-brand-pink/20">
                <Zap className="w-3.5 h-3.5 text-brand-pink" />
                <span>Instant WhatsApp Connect</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-lavender text-brand-royal border border-brand-vibrant/20">
                <TrendingUp className="w-3.5 h-3.5 text-brand-vibrant" />
                <span>Complimentary Growth Audit</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Zero Spam &bull; 100% Confidential</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Grid: Agency Hub + Interactive Form */}
      <section className="py-12 sm:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: Direct Connection & Hub (col 1-5) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* WhatsApp Fast-Track Priority Box */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                onMouseMove={handleCardSpotlight}
                className="card-modern card-modern-emerald group rounded-3xl bg-gradient-to-br from-[#25D366]/10 via-white to-emerald-50/40 p-7 sm:p-8 border border-[#25D366]/30 shadow-soft"
              >
                <div className="relative z-10">
                  <div className="absolute -top-7 -right-7 w-32 h-32 bg-[#25D366]/15 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/15 text-[#128C7E] text-xs font-bold uppercase tracking-wider group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                      <span className="w-2 h-2 rounded-full bg-[#25D366] group-hover:bg-white animate-pulse" />
                      Fastest Response
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-brand-dark mb-2">
                    Instant WhatsApp Chat
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mb-6">
                    Prefer direct messaging over email forms? Chat immediately with our leadership team on WhatsApp for fast feedback, quotes, and strategy scoping.
                  </p>

                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <MessageCircle className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    <span>Start WhatsApp Chat (+91 90256 82637)</span>
                  </a>
                </div>
              </motion.div>

              {/* Direct Communication Channels */}
              <div
                onMouseMove={handleCardSpotlight}
                className="card-modern card-modern-violet group bg-white rounded-3xl p-7 sm:p-8 border border-brand-lavender shadow-soft space-y-6"
              >
                <div className="relative z-10 space-y-6">
                <div className="border-b border-brand-lavender/60 pb-4">
                  <h3 className="text-lg font-bold text-brand-dark">
                    Agency Communication Hub
                  </h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Direct points of contact for partnerships and inquiries.
                  </p>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-3 rounded-2xl hover:bg-gradient-to-r hover:from-brand-lightPink/80 hover:to-pink-50/80 hover:border-brand-pink/30 border border-transparent hover:shadow-xs transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-brand-lightPink text-brand-pink flex items-center justify-center shrink-0 shadow-xs">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider block">
                        Direct Phone Line
                      </span>
                      <a 
                        href="tel:+919025682637" 
                        className="text-base font-bold text-brand-dark hover:text-brand-pink transition-colors"
                      >
                        +91 90256 82637
                      </a>
                      <span className="block text-[11px] text-emerald-600 font-medium mt-0.5">
                        Mon – Sat &bull; 9:00 AM – 8:00 PM IST
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 p-3 rounded-2xl hover:bg-gradient-to-r hover:from-brand-lavender hover:to-purple-50/80 hover:border-brand-vibrant/30 border border-transparent hover:shadow-xs transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-brand-lavender text-brand-vibrant flex items-center justify-center shrink-0 shadow-xs">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider block">
                        Direct Email Inquiries
                      </span>
                      <a 
                        href="mailto:Kanimozhli1205@gmail.com" 
                        className="text-sm sm:text-base font-bold text-brand-dark hover:text-brand-vibrant transition-colors break-all"
                      >
                        Kanimozhli1205@gmail.com
                      </a>
                      <span className="block text-[11px] text-brand-muted mt-0.5">
                        Replies typically within 24 hours
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4 p-3 rounded-2xl hover:bg-gradient-to-r hover:from-indigo-50/80 hover:to-brand-lavender hover:border-brand-royal/30 border border-transparent hover:shadow-xs transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-brand-lavender text-brand-royal flex items-center justify-center shrink-0 shadow-xs">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider block">
                        Agency Location
                      </span>
                      <span className="text-sm sm:text-base font-bold text-brand-dark block">
                        Chennai, Tamil Nadu, India
                      </span>
                      <span className="text-[11px] text-brand-muted">
                        Serving ambitious brands across India & globally
                      </span>
                    </div>
                  </li>
                </ul>

                {/* Social Connect Banner */}
                <div className="pt-4 border-t border-brand-lavender/60">
                  <span className="text-xs font-bold text-brand-dark uppercase tracking-wider block mb-3">
                    Follow Our Growth Case Studies
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href="https://www.instagram.com/digitalrise.marketing?igsh=NXQydmphN25uMHFu"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 p-3 rounded-2xl bg-brand-lavender/60 hover:bg-gradient-to-r hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white text-brand-dark text-xs font-semibold hover:shadow-md hover:scale-[1.02] transition-all group"
                    >
                      <InstagramIcon className="w-4 h-4 text-brand-pink group-hover:text-white transition-colors" />
                      <span className="truncate">Instagram</span>
                    </a>
                    <a
                      href="https://www.facebook.com/61568927412231/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 p-3 rounded-2xl bg-brand-lavender/60 hover:bg-[#1877F2] hover:text-white text-brand-dark text-xs font-semibold hover:shadow-md hover:scale-[1.02] transition-all group"
                    >
                      <FacebookIcon className="w-4 h-4 text-[#1877F2] group-hover:text-white transition-colors" />
                      <span className="truncate">Facebook</span>
                    </a>
                  </div>
                </div>
                </div>
              </div>

              {/* Quality & Trust Metric Card */}
              <div
                onMouseMove={handleCardSpotlight}
                className="card-modern card-modern-pink bg-gradient-to-br from-brand-violet to-brand-royal rounded-3xl p-6 text-white shadow-soft group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-brand-lavender uppercase tracking-wider">
                      Client Commitment
                    </span>
                    <h4 className="text-lg font-bold mt-1">100% Data-Driven Execution</h4>
                    <p className="text-xs text-brand-lavender/80 mt-1 max-w-xs">
                      Every strategy is backed by deep search analytics, clean funnel tracking, and transparent reporting.
                    </p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 group-hover:rotate-12 transition-transform duration-300">
                    <Sparkles className="w-7 h-7 text-yellow-300" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Modern Interactive Form (col 6-12) */}
            <div className="lg:col-span-7">
              <div
                onMouseMove={handleCardSpotlight}
                className="card-modern card-modern-violet card-modern-no-lift bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-brand-lavender shadow-hover"
              >
                <div className="relative z-10">
                
                <AnimatePresence mode="wait">
                  {isSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="text-center py-6 sm:py-8 space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-soft border border-emerald-200">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
                          Enquiry Ready on WhatsApp
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark pt-2">
                          Thank You, {submissionReceipt?.fullName || 'Valued Client'}!
                        </h3>
                        <p className="text-brand-muted text-sm max-w-md mx-auto leading-relaxed">
                          Your project details have been formatted and prepared. WhatsApp has been opened to connect directly with our strategic team at <strong>+91 90256 82637</strong>.
                        </p>
                      </div>

                      {/* Confirmation Receipt Summary */}
                      {submissionReceipt && (
                        <div className="bg-brand-offWhite p-6 rounded-2xl border border-brand-lavender text-left max-w-md mx-auto space-y-3 text-xs shadow-xs">
                          <div className="flex justify-between border-b border-brand-lavender/60 pb-2">
                            <span className="text-brand-muted font-medium">Reference Code:</span>
                            <span className="font-mono font-bold text-brand-vibrant">{submissionReceipt.referenceId}</span>
                          </div>
                          <div className="flex justify-between border-b border-brand-lavender/60 pb-2">
                            <span className="text-brand-muted font-medium">Client / Business:</span>
                            <span className="font-semibold text-brand-dark">{submissionReceipt.fullName} ({submissionReceipt.businessName})</span>
                          </div>
                          <div className="flex justify-between border-b border-brand-lavender/60 pb-2">
                            <span className="text-brand-muted font-medium">Requested Service:</span>
                            <span className="font-semibold text-brand-royal">{submissionReceipt.service}</span>
                          </div>
                          <div className="flex justify-between border-b border-brand-lavender/60 pb-2">
                            <span className="text-brand-muted font-medium">Contact Phone:</span>
                            <span className="font-medium text-brand-dark">{submissionReceipt.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-brand-muted font-medium">Timestamp:</span>
                            <span className="font-mono text-brand-dark">{submissionReceipt.timestamp}</span>
                          </div>
                        </div>
                      )}

                      <div className="p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 text-xs text-[#128C7E] max-w-md mx-auto flex items-center justify-center gap-2.5 font-semibold">
                        <MessageCircle className="w-4 h-4 shrink-0 text-[#25D366]" />
                        <span>Connected to WhatsApp Lead: <strong>+91 90256 82637</strong></span>
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Button
                          variant="secondary"
                          size="md"
                          onClick={resetForm}
                        >
                          Submit Another Inquiry
                        </Button>
                        <a
                          href={submissionReceipt?.whatsappUrl || whatsappDirectUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#1EBE5D] transition-all shadow-md hover:shadow-lg"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Open in WhatsApp</span>
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      noValidate
                    >
                      {/* Form Header */}
                      <div className="border-b border-brand-lavender/60 pb-5">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-vibrant mb-1.5">
                          <Sparkles className="w-4 h-4" />
                          <span>Quick Strategy Assessment</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                          Tell Us About Your Project
                        </h2>
                        <p className="text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
                          Fill out the details below. Clicking <strong>Send Enquiry</strong> directly routes your requirements to our WhatsApp team for an immediate response.
                        </p>
                      </div>

                      {/* Row 1: Full Name & Business Name */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="fullName" className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                            Full Name <span className="text-brand-pink">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-muted">
                              <User className="w-4 h-4" />
                            </div>
                            <input
                              type="text"
                              id="fullName"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleChange}
                              placeholder="e.g. Alex Morgan"
                              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none transition-all ${
                                errors.fullName
                                  ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                                  : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                              }`}
                            />
                          </div>
                          {errors.fullName && (
                            <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="businessName" className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                            Business / Brand Name <span className="text-brand-pink">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-muted">
                              <Building2 className="w-4 h-4" />
                            </div>
                            <input
                              type="text"
                              id="businessName"
                              name="businessName"
                              value={formData.businessName}
                              onChange={handleChange}
                              placeholder="e.g. Horizon Labs"
                              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none transition-all ${
                                errors.businessName
                                  ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                                  : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                              }`}
                            />
                          </div>
                          {errors.businessName && (
                            <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.businessName}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Row 2: Email & Phone Number */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="email" className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                            Email Address <span className="text-brand-pink">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-muted">
                              <Mail className="w-4 h-4" />
                            </div>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="alex@example.com"
                              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none transition-all ${
                                errors.email
                                  ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                                  : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                              }`}
                            />
                          </div>
                          {errors.email && (
                            <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">
                            Phone Number <span className="text-brand-pink">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-muted">
                              <Phone className="w-4 h-4" />
                            </div>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+91 90256 82637"
                              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none transition-all ${
                                errors.phone
                                  ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                                  : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                              }`}
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Row 3: Service Interested In - Interactive Quick Pills + Select */}
                      <div className="space-y-3">
                        <label htmlFor="service" className="block text-xs font-bold text-brand-dark uppercase tracking-wider">
                          Service Interested In <span className="text-brand-pink">*</span>
                        </label>

                        {/* Fast Clickable Pills */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {SERVICE_OPTIONS.map((item) => {
                            const isSelected = formData.service === item.value;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelectService(item.value)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                                  isSelected
                                    ? 'bg-gradient-primary text-white shadow-xs scale-[1.02]'
                                    : 'bg-brand-lavender/60 text-brand-dark hover:bg-brand-lavender border border-brand-lavender'
                                }`}
                              >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                                {isSelected && <Check className="w-3 h-3 ml-0.5" />}
                              </button>
                            );
                          })}
                        </div>

                        {/* Dropdown Fallback */}
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border text-sm text-brand-dark focus:outline-none transition-all ${
                            errors.service
                              ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                              : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                          }`}
                        >
                          <option value="">Or select from list...</option>
                          <option value="Search Engine Optimization">Search Engine Optimization (SEO)</option>
                          <option value="Search Engine Marketing">Search Engine Marketing (SEM / Google Ads)</option>
                          <option value="Social Media Marketing">Social Media Marketing (SMM)</option>
                          <option value="Social Media Handling">Social Media Handling</option>
                          <option value="Content Creation">Content Creation</option>
                          <option value="Graphic Designing">Graphic Designing</option>
                          <option value="Full-Service Growth Strategy">Full-Service Growth Strategy</option>
                        </select>
                        {errors.service && (
                          <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.service}
                          </p>
                        )}
                      </div>

                      {/* Row 4: Project Description */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label htmlFor="description" className="block text-xs font-bold text-brand-dark uppercase tracking-wider">
                            Project Description & Goals <span className="text-brand-pink">*</span>
                          </label>
                          <span className="text-[11px] text-brand-muted">
                            Min 15 characters
                          </span>
                        </div>
                        <textarea
                          id="description"
                          name="description"
                          rows={4}
                          value={formData.description}
                          onChange={handleChange}
                          placeholder="Tell us about your brand, current challenges, timeline, and growth objectives..."
                          className={`w-full px-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-brand-muted/60 focus:outline-none transition-all resize-y ${
                            errors.description
                              ? 'border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-1 focus:ring-rose-500'
                              : 'border-brand-lavender/90 bg-brand-offWhite/60 focus:border-brand-vibrant focus:bg-white focus:ring-1 focus:ring-brand-vibrant'
                          }`}
                        />
                        {errors.description && (
                          <p className="text-xs text-rose-500 mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.description}
                          </p>
                        )}
                      </div>

                      {/* Submit Action */}
                      <div className="pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          disabled={isSubmitting}
                          icon={isSubmitting ? null : MessageCircle}
                          className="w-full justify-center shadow-glow-primary hover:shadow-hover text-base py-4 font-bold"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-2">
                              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Opening WhatsApp...</span>
                            </span>
                          ) : (
                            'Send Enquiry via WhatsApp'
                          )}
                        </Button>
                      </div>

                      {/* Reassurance Footer */}
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[11px] text-brand-muted text-center pt-2 border-t border-brand-lavender/60">
                        <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>Strict Privacy &bull; Zero Spam</span>
                        </div>
                        <span className="hidden sm:inline text-brand-lavender">&bull;</span>
                        <span>Opens WhatsApp directly with <strong>+91 90256 82637</strong></span>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3-Step "What Happens Next?" Process Section */}
      <section className="py-16 bg-white border-y border-brand-lavender/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-brand-lavender/60 px-4 py-1.5 rounded-full inline-block mb-3">
              Transparent Roadmap
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
              What Happens After You Inquire?
            </h3>
            <p className="text-sm text-brand-muted mt-2">
              Our clear, straightforward client onboarding process designed for rapid turnaround and zero friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              onMouseMove={handleCardSpotlight}
              className="card-modern card-modern-violet p-7 rounded-3xl bg-brand-offWhite border border-brand-lavender shadow-soft group"
            >
              <div className="relative z-10">
                <span className="text-3xl font-extrabold text-brand-vibrant/25 group-hover:text-brand-vibrant transition-colors">
                  01
                </span>
                <h4 className="text-lg font-bold text-brand-dark group-hover:text-brand-vibrant mt-2 mb-2 transition-colors">
                  Discovery & Initial Review
                </h4>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  We review your enquiry details, assess your current online search visibility and social channels, and identify immediate growth opportunities.
                </p>
              </div>
            </div>

            <div
              onMouseMove={handleCardSpotlight}
              className="card-modern card-modern-pink p-7 rounded-3xl bg-brand-offWhite border border-brand-lavender shadow-soft group"
            >
              <div className="relative z-10">
                <span className="text-3xl font-extrabold text-brand-pink/25 group-hover:text-brand-pink transition-colors">
                  02
                </span>
                <h4 className="text-lg font-bold text-brand-dark group-hover:text-brand-pink mt-2 mb-2 transition-colors">
                  15-Min Strategy Session
                </h4>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  We connect directly on WhatsApp or phone to clarify requirements, define target milestones, and align on budget and timeline.
                </p>
              </div>
            </div>

            <div
              onMouseMove={handleCardSpotlight}
              className="card-modern card-modern-blue p-7 rounded-3xl bg-brand-offWhite border border-brand-lavender shadow-soft group"
            >
              <div className="relative z-10">
                <span className="text-3xl font-extrabold text-brand-royal/25 group-hover:text-brand-royal transition-colors">
                  03
                </span>
                <h4 className="text-lg font-bold text-brand-dark group-hover:text-brand-royal mt-2 mb-2 transition-colors">
                  Campaign Kickoff & Execution
                </h4>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  Our specialists begin implementation with weekly checkpoints, transparent attribution, and measurable business growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 bg-brand-offWhite">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-vibrant bg-white px-4 py-1.5 rounded-full inline-block mb-3 border border-brand-lavender">
              Clear Answers
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  onMouseMove={handleCardSpotlight}
                  className="card-modern card-modern-violet card-modern-no-lift bg-white rounded-2xl border border-brand-lavender shadow-xs"
                >
                  <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-brand-dark hover:text-brand-vibrant transition-colors text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-brand-vibrant shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-brand-muted shrink-0 ml-4" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-brand-muted leading-relaxed border-t border-brand-lavender/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
