'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { InfluicLogo } from './InfluicLogo';

interface HeroSectionProps {
  onOpenApply: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home', active: true },
  { href: '#studio', label: 'Creator Studio', active: false },
  { href: '#process', label: 'How It Works', active: false },
  { href: '#case-studies', label: 'Case Studies', active: false },
  { href: '#services', label: 'Services', active: false },
];

export function HeroSection({ onOpenApply }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="home"
      className="hero-glow relative min-h-[100svh] lg:min-h-[760px] flex flex-col justify-between overflow-hidden pt-6 md:pt-8 pb-14 md:pb-20"
    >
      {/* Top Navigation — 3-Zone Contract */}
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10 shrink-0">
        <header className="flex items-center justify-between gap-8 py-1">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="inline-flex items-center text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-md whitespace-nowrap shrink-0"
            aria-label="Influic Home"
          >
            <InfluicLogo variant="compact" />
          </a>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 ${
                  link.active
                    ? 'text-white font-semibold'
                    : 'text-[#C2CBE3]/80 hover:text-white'
                } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenApply}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#070B14] text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-sm"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0D1324]/80 border border-white/15 text-white hover:bg-[#1B2238] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 rounded-2xl bg-[#0D1324]/95 border border-[#1C243B] p-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#F0EFFD] hover:bg-[#1B2238]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApply();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold cursor-pointer"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Hero Centerpiece — Centered Vertically With Generous Breathing Room */}
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10 my-auto pt-14 pb-10 md:pt-20 md:pb-12 flex flex-col items-center text-center">
        <h1 className="font-display text-[34px] leading-[40px] tracking-[-0.6px] sm:text-[46px] sm:leading-[52px] lg:text-[56px] lg:leading-[64px] lg:tracking-[-1.2px] font-bold text-white max-w-2xl text-balance mb-5 md:mb-6">
          Turn Creator Expertise Into Thriving Academies.
        </h1>
        <p className="text-[15px] leading-[23px] md:text-[17px] md:leading-[26px] text-[#D2DBF2]/80 max-w-lg text-pretty mb-8 md:mb-9">
          We partner with top creators to build, launch, and scale studio-grade digital courses and learning ecosystems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-sm"
          >
            <span>Partner With Us</span>
          </button>

          <a
            href="#case-studies"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#091124]/75 border border-white/15 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#131F3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1146F5]"
          >
            <span>Explore Academies</span>
            <ArrowUpRight className="w-4 h-4 text-white/80" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Monumental Wordmark Anchored to Bottom of Screen */}
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10 shrink-0 select-none pointer-events-none">
        <InfluicLogo variant="monumental" className="w-full h-auto block" />
      </div>
    </section>
  );
}
