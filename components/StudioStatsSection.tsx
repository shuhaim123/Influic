'use client';

import React from 'react';
import { Sparkle } from 'lucide-react';
import { STUDIO_STATS } from '@/lib/academy-data';

export function StudioStatsSection() {
  return (
    <section
      id="studio"
      className="studio-glow relative z-10 -mt-10 md:-mt-14 rounded-t-[32px] md:rounded-t-[48px] pt-14 md:pt-20 pb-20 md:pb-24"
    >
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10">
        <h2 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[46px] md:leading-[54px] md:tracking-[-0.9px] font-bold text-white max-w-4xl mb-10 md:mb-12">
          Every creator has expertise —
          <br className="hidden sm:inline" /> Influic turns it into a scalable
          <br className="hidden sm:inline" /> academy.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 lg:items-end">
          {STUDIO_STATS.map((stat) => {
            const isCobalt = stat.variant === 'cobalt';

            return (
              <article
                key={stat.id}
                className={`flex flex-col justify-between p-6 md:p-7 rounded-[22px] min-h-[220px] ${stat.minHeightClass} ${
                  isCobalt
                    ? 'bg-gradient-to-b from-[#1A58FF] to-[#0D3AD8] border border-[#4D83FF]/35 text-white shadow-[0_18px_48px_-14px_rgba(17,70,245,0.45)]'
                    : 'bg-[#091021]/95 border border-[#1E2A4A] text-white'
                }`}
              >
                <div>
                  <p className="font-display text-[36px] leading-[42px] md:text-[42px] md:leading-[48px] font-bold tracking-[-0.8px] text-white mb-5 tabular-nums">
                    {stat.metric}
                  </p>
                  <h3 className="text-[15px] leading-[21px] font-semibold text-white mb-1.5">
                    {stat.title}
                  </h3>
                  <p
                    className={`text-[13px] leading-[19px] ${
                      isCobalt ? 'text-white/85' : 'text-[#97A3C4]'
                    }`}
                  >
                    {stat.description}
                  </p>
                </div>

                <footer className="flex justify-end pt-6">
                  <Sparkle
                    className={`w-4 h-4 fill-current ${
                      isCobalt ? 'text-white/75' : 'text-white/60'
                    }`}
                    aria-hidden="true"
                  />
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
