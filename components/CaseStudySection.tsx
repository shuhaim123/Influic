'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyItem } from '@/lib/academy-data';

interface CaseStudySectionProps {
  onOpenCaseStudy: (study: CaseStudyItem) => void;
}

export function CaseStudySection({ onOpenCaseStudy }: CaseStudySectionProps) {
  const currentStudy = CASE_STUDIES[0];

  return (
    <section
      id="case-studies"
      className="case-study-glow relative overflow-hidden pt-14 md:pt-16 pb-20 md:pb-24 border-t border-[#151F38]"
    >
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Kicker Badge — matches ServicesSection hierarchy */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1631] border border-[#1E2E5A] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#245BFF]" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8DA8FF]">
            Flagship Academy Case Study
          </span>
        </div>

        {/* Section Header */}
        <div className="mb-8 md:mb-10">
          <h2 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] md:text-[40px] md:leading-[47px] md:tracking-[-0.8px] font-bold text-white max-w-xl">
            Much more than just a{' '}
            <span className="text-[#245BFF]">video course.</span>
          </h2>
        </div>

        {/* Connected Showcase Card — matches StudioStatsSection card language */}
        <div className="rounded-[24px] bg-[#091021]/95 border border-[#1E2A4A] p-6 sm:p-8 md:p-10 shadow-[0_24px_60px_-18px_rgba(8,20,64,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual Stage: Floating 3D CapCut Glass Emblem + Rings */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center py-4">
              <div
                className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[220px] sm:w-[340px] sm:h-[260px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(29,86,255,0.24)_0%,rgba(12,35,112,0.14)_45%,transparent_72%)] blur-xl"
                aria-hidden="true"
              />

              <div className="relative z-10 w-[175px] h-[145px] sm:w-[205px] sm:h-[170px] md:w-[225px] md:h-[188px] drop-shadow-[0_20px_32px_rgba(3,8,28,0.85)]">
                <Image
                  src="/assets/aistudio/image_f26a2d07.png"
                  alt="CapCut Mobile Video Editing 3D glass emblem"
                  fill
                  sizes="(max-width: 640px) 175px, (max-width: 768px) 205px, 225px"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>

              <div
                className="pointer-events-none select-none relative -mt-6 sm:-mt-7 flex items-center justify-center w-full"
                aria-hidden="true"
              >
                <div className="relative flex items-center justify-center w-[270px] h-[82px] sm:w-[330px] sm:h-[100px] md:w-[360px] md:h-[110px]">
                  <div className="absolute inset-0 rounded-[50%] border border-[#285CFF]/15" />
                  <div className="absolute w-[78%] h-[78%] rounded-[50%] border border-[#285CFF]/25" />
                  <div className="absolute w-[56%] h-[56%] rounded-[50%] border border-[#285CFF]/35" />
                  <div className="absolute w-[35%] h-[35%] rounded-[50%] border border-[#285CFF]/45 bg-[radial-gradient(ellipse_at_center,rgba(37,91,255,0.22)_0%,transparent_75%)]" />
                </div>
              </div>
            </div>

            {/* Right Column: Case Study Details & Metric Tiles */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h3 className="font-display text-[24px] leading-[30px] sm:text-[28px] sm:leading-[34px] md:text-[32px] md:leading-[38px] font-bold text-white mb-3 tracking-[-0.02em]">
                Learn2Edit — CapCut Mobile Video Editing
              </h3>

              <p className="text-[14px] leading-[22px] text-[#97A3C4] max-w-xl mb-6 text-pretty">
                Our flagship mobile video editing academy built from the ground up with full studio production, custom LMS, and launch marketing.
              </p>

              {/* Dual Metric Tiles — matches StudioStatsSection stat tiles */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-7">
                <div className="rounded-2xl bg-[#0D1631]/80 border border-[#1D2B53] px-5 py-4">
                  <p className="font-display text-[26px] sm:text-[32px] font-bold text-white leading-none tabular-nums">
                    1,000+
                  </p>
                  <p className="text-[12px] text-[#8E98B6] mt-1.5">
                    Students Enrolled
                  </p>
                </div>
                <div className="rounded-2xl bg-[#0D1631]/80 border border-[#1D2B53] px-5 py-4">
                  <p className="font-display text-[26px] sm:text-[32px] font-bold text-white leading-none tabular-nums">
                    ₹5.5 Lakhs
                  </p>
                  <p className="text-[12px] text-[#8E98B6] mt-1.5">
                    Revenue Generated
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenCaseStudy(currentStudy)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#070B14] text-[13px] font-semibold whitespace-nowrap shrink-0 hover:bg-blue-50 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
