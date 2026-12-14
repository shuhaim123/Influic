'use client';

import React from 'react';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { InfluicLogo } from './InfluicLogo';

interface FooterSectionProps {
  onOpenPlaybooks: () => void;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
  onOpenApply: () => void;
}

export function FooterSection({
  onOpenPlaybooks,
  onOpenLegal,
  onOpenApply,
}: FooterSectionProps) {
  return (
    <footer className="footer-gradient-surface text-white pt-10 md:pt-14 pb-0 overflow-hidden">
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 md:pb-16">
          {/* Left Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-3.5">
            <a
              href="#home"
              className="inline-flex items-center text-white w-fit rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label="Influic"
            >
              <InfluicLogo variant="compact" />
            </a>
            <p className="text-[13px] leading-[19px] text-[#9AA6C8] max-w-xs">
              Turn creator expertise into thriving academies.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-1">
              <a
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenApply();
                }}
                aria-label="Influic on Instagram"
                className="text-[#8D99BC] hover:text-white"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenApply();
                }}
                aria-label="Influic on X"
                className="text-[#8D99BC] hover:text-white"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenApply();
                }}
                aria-label="Influic on YouTube"
                className="text-[#8D99BC] hover:text-white"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#apply"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenApply();
                }}
                aria-label="Influic on LinkedIn"
                className="text-[#8D99BC] hover:text-white"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <p className="text-[12px] leading-[18px] text-[#6E7A9C] pt-3">
              © 2026 Influic. All rights reserved.
            </p>
          </div>

          {/* Right Link Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 md:justify-items-end">
            <div className="flex flex-col gap-2.5">
              <h3 className="text-[13px] font-semibold text-white mb-1">Platform</h3>
              <a href="#home" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                Home
              </a>
              <a href="#studio" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                Creator Studio
              </a>
              <a href="#process" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                How It Works
              </a>
              <a href="#case-studies" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                Case Studies
              </a>
              <a href="#services" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                Services
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[13px] font-semibold text-white mb-1">Resources</h3>
              <button
                type="button"
                onClick={onOpenPlaybooks}
                className="text-left text-[12.5px] text-[#8E9BBF] hover:text-white cursor-pointer"
              >
                Creator Playbooks
              </button>
              <a href="#faq" className="text-[12.5px] text-[#8E9BBF] hover:text-white">
                Partner FAQ
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[13px] font-semibold text-white mb-1">
                Legal &amp; Contact
              </h3>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-left text-[12.5px] text-[#8E9BBF] hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-left text-[12.5px] text-[#8E9BBF] hover:text-white cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={onOpenApply}
                className="text-left text-[12.5px] text-[#8E9BBF] hover:text-white cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Edge-to-Edge Monumental Footer Wordmark Signature */}
        <div
          className="select-none pointer-events-none pt-2 -mb-2 md:-mb-5"
          aria-hidden="true"
        >
          <InfluicLogo variant="footer" className="w-full h-auto block" />
        </div>
      </div>
    </footer>
  );
}
