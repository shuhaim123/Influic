'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/academy-data';

interface ProcessAndApplySectionProps {
  onOpenApply: () => void;
}

export function ProcessAndApplySection({ onOpenApply }: ProcessAndApplySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Section 2 inline form state
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [applicantName, setApplicantName] = useState('');
  const [contactHandle, setContactHandle] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedPartner, setSubmittedPartner] = useState<{
    name: string;
    contact: string;
  } | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1));
  };

  // Show 3 crisp cards + 4th card peeking blurred on desktop
  const windowStart = activeIndex >= 2 ? 1 : 0;
  const windowEnd = windowStart + 2;

  const handleGetStarted = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const trimmedContact = contactHandle.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      nameInputRef.current?.focus();
      return;
    }
    if (!trimmedContact) {
      setFormError('Please enter your email or creator handle.');
      return;
    }

    setFormError('');
    setSubmittedPartner({
      name: trimmedName,
      contact: trimmedContact,
    });
  };

  return (
    <>
      {/* Section 1: Interactive Process Carousel */}
      <section
        id="process"
        className="relative z-10 -mt-10 md:-mt-14 rounded-t-[32px] md:rounded-t-[48px] overflow-hidden bg-gradient-to-br from-[#1D4ED8] via-[#1638B8] to-[#060911] pt-16 md:pt-20 pb-20 md:pb-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Header Row (2-column split) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs tracking-widest uppercase text-blue-200/80 mb-3 font-medium">
                THE PROCESS · INFLUIC METHODOLOGY
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.08] max-w-xl">
                How We Build Your Digital Academy
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-5">
              <p className="text-sm md:text-base text-blue-100/85 leading-relaxed max-w-md lg:text-right">
                Full-stack production, technology, and marketing at zero upfront cost so you focus strictly on teaching.
              </p>

              {/* Circular Carousel Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous process step"
                  className="w-11 h-11 rounded-full border border-white/30 text-white inline-flex items-center justify-center hover:bg-white/10 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next process step"
                  className="w-11 h-11 rounded-full bg-white text-slate-950 inline-flex items-center justify-center hover:bg-blue-50 transition-colors duration-200 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Horizontal Card Track (3 Crisp Cards + Softly Blurred 4th Peek) */}
          <div
            className={`overflow-hidden py-5 -mx-2 px-2 ${
              activeIndex >= 2
                ? 'md:[mask-image:linear-gradient(to_right,transparent_0%,black_9%,black_100%)]'
                : 'md:[mask-image:linear-gradient(to_right,black_0%,black_90%,transparent_100%)]'
            }`}
          >
            {/* Desktop Horizontal Track */}
            <motion.div
              className="hidden md:flex items-end gap-5"
              animate={{ x: activeIndex >= 2 ? '-26.5%' : '0%' }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                const isOutsideWindow = idx < windowStart || idx > windowEnd;

                return (
                  <motion.article
                    key={step.step}
                    initial={false}
                    animate={{
                      minHeight: isActive ? 344 : 282,
                    }}
                    whileHover={{
                      scale: 1.03,
                      y: -6,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => {
                      if (!isActive) setActiveIndex(idx);
                    }}
                    className={`w-[calc((100%-40px)/3.18)] shrink-0 rounded-3xl p-6 lg:p-7 flex flex-col justify-between transition-[background-color,border-color,color,box-shadow,filter,opacity] duration-500 ease-out ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-2xl z-10'
                        : isOutsideWindow
                          ? 'bg-white/20 backdrop-blur-md border border-white/15 text-white blur-[3px] opacity-60 hover:blur-0 hover:opacity-95 hover:bg-white/28 cursor-pointer'
                          : 'bg-white/25 backdrop-blur-md border border-white/15 text-white hover:bg-white/32 cursor-pointer'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block text-[11px] font-mono tracking-widest uppercase mb-3 transition-colors duration-300 ${
                          isActive ? 'text-slate-400' : 'text-blue-100/80'
                        }`}
                      >
                        {step.step} · {step.weeks}
                      </span>

                      <h3
                        className={`font-display text-2xl font-semibold tracking-tight leading-snug transition-colors duration-300 ${
                          isActive ? 'text-slate-950 mb-3' : 'text-white'
                        }`}
                      >
                        {step.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden text-sm md:text-[15px] leading-relaxed text-slate-600"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-6">
                      {isActive ? (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenApply();
                            }}
                            className="px-5 py-2.5 rounded-full bg-[#090B10] hover:bg-slate-800 text-white text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                          >
                            Apply as a Partner
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenApply();
                            }}
                            aria-label={`Apply for ${step.title}`}
                            className="w-10 h-10 rounded-full bg-[#090B10] hover:bg-slate-800 text-white inline-flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveIndex(idx);
                            }}
                            className="px-5 py-2.5 rounded-full bg-white text-slate-950 hover:bg-blue-50 text-xs font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                          >
                            Explore process
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveIndex(idx);
                            }}
                            aria-label={`Explore ${step.title}`}
                            className="w-10 h-10 rounded-full bg-white text-slate-950 hover:bg-blue-50 inline-flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0"
                          >
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>

            {/* Mobile Vertical Stack */}
            <div className="flex flex-col gap-4 md:hidden">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <article
                    key={step.step}
                    onClick={() => {
                      if (!isActive) setActiveIndex(idx);
                    }}
                    className={`rounded-3xl p-6 flex flex-col justify-between transition-colors duration-300 ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-2xl'
                        : 'bg-white/25 backdrop-blur-md border border-white/15 text-white cursor-pointer'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block text-[11px] font-mono tracking-widest uppercase mb-2.5 ${
                          isActive ? 'text-slate-400' : 'text-blue-100/80'
                        }`}
                      >
                        {step.step} · {step.weeks}
                      </span>
                      <h3
                        className={`font-display text-xl font-semibold tracking-tight leading-snug ${
                          isActive ? 'text-slate-950 mb-2.5' : 'text-white'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isActive && (
                        <p className="text-sm leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-5">
                      {isActive ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenApply();
                          }}
                          className="px-5 py-2.5 rounded-full bg-[#090B10] text-white text-xs font-semibold cursor-pointer"
                        >
                          Apply as a Partner
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(idx);
                          }}
                          className="px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs font-semibold cursor-pointer"
                        >
                          Explore process
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Partnership Application Split — Compact Visual Proportions */}
      <section
        id="apply"
        className="apply-gradient-surface"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center py-12 md:py-16 px-6">
          {/* Left Column */}
          <div className="md:col-span-7 flex flex-col items-start">
            <span className="text-[11px] tracking-widest uppercase text-slate-300 font-medium mb-2.5">
              PARTNERSHIP APPLICATION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[44px] md:leading-[1.08] font-medium tracking-tight text-white mb-3.5 max-w-xl">
              Ready to Build Your Academy?
            </h2>
            <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed max-w-md mb-6">
              We fund, produce, and scale your academy while you focus on teaching.
            </p>

            <button
              type="button"
              onClick={handleGetStarted}
              className="inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-slate-100 rounded-full px-6 py-2.5 text-[13px] font-semibold transition-colors duration-200 cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get Started</span>
            </button>
          </div>

          {/* Right Column: Compact Pure White Form Card */}
          <div className="md:col-span-5">
            <div className="bg-white rounded-[24px] p-6 md:p-7 shadow-2xl text-slate-950 max-w-[440px] w-full md:ml-auto">
              {submittedPartner ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="text-center py-2 space-y-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1652F0] text-white inline-flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-slate-950">
                      Application received, {submittedPartner.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Our partnerships team will reach out to{' '}
                      <span className="font-semibold text-slate-900">
                        {submittedPartner.contact}
                      </span>{' '}
                      within 48 hours.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onOpenApply}
                      className="bg-[#090B10] hover:bg-slate-800 text-white font-medium py-3 rounded-xl w-full transition-colors duration-200 cursor-pointer text-xs"
                    >
                      Complete Full Creator Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedPartner(null);
                        setApplicantName('');
                        setContactHandle('');
                      }}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 py-1 cursor-pointer transition-colors"
                    >
                      Submit another application
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate>
                  <h3 className="text-lg font-semibold text-slate-950 text-center mb-4">
                    Let’s launch{' '}
                    <span className="text-[#1652F0]">your academy today</span>
                  </h3>

                  {formError && (
                    <div
                      role="alert"
                      className="mb-3 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <div>
                      <label htmlFor="partner-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="partner-name"
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Your name"
                        className="bg-slate-200/80 text-slate-900 placeholder-slate-500 px-4 py-3 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1652F0]/40 transition"
                      />
                    </div>

                    <div>
                      <label htmlFor="partner-contact" className="sr-only">
                        Your email / Handle
                      </label>
                      <input
                        id="partner-contact"
                        type="text"
                        value={contactHandle}
                        onChange={(e) => setContactHandle(e.target.value)}
                        placeholder="Your email / Handle"
                        className="bg-slate-200/80 text-slate-900 placeholder-slate-500 px-4 py-3 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1652F0]/40 transition"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#090B10] hover:bg-slate-800 text-white font-medium py-3.5 rounded-xl w-full mt-1 inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer text-sm"
                    >
                      <span>Apply as a Partner</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
