'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Filter,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '@/lib/academy-data';
import blueWaveImg from '@/src/assets/images/blue_wave_abstract_1797229664358.jpg';

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'videocam':
      return <Video className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'filter':
      return <Filter className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(1);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const visibleServices = showAllGrid ? SERVICES : SERVICES.slice(0, 4);

  return (
    <section
      id="services"
      className="grid-surface-light text-[#141724] pt-10 md:pt-12 pb-14 md:pb-16"
    >
      <div className="w-full max-w-[1360px] mx-auto px-5 md:px-10">
        {/* Kicker Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-[#E2E5F0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#164AF5]" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5B6175]">
            Services &amp; Capabilities
          </span>
        </div>

        {/* Header Split */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-7 md:mb-9">
          <h2 className="font-display text-[28px] leading-[34px] tracking-[-0.5px] md:text-[40px] md:leading-[47px] md:tracking-[-0.8px] font-bold text-[#141724] max-w-2xl">
            Everything You Need to Build
            <br className="hidden sm:inline" /> &amp; Grow Your{' '}
            <span className="text-[#164AF5]">Digital Academy.</span>
          </h2>

          <div className="flex flex-col items-start gap-3 max-w-[305px] lg:pt-0.5">
            <p className="text-[14px] leading-[20px] text-[#5F6578]">
              One integrated partner taking your creator expertise from initial concept to global scale.
            </p>
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-[#090F1E] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090F1E]"
            >
              <span>{showAllGrid ? 'Show Featured 4' : 'Explore All Services'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Capability Cards Grid — Zero Animations, Default #2 Highlighted, Opens on Hover, Upper Indices Only */}
        <div
          onMouseLeave={() => setHoveredIndex(1)}
          className={`grid grid-cols-1 md:grid-cols-2 ${
            showAllGrid ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          } gap-5 lg:gap-6 items-center`}
        >
          {visibleServices.map((service, idx) => {
            const isHighlighted = idx === hoveredIndex;
            const isFirstCard = service.index === '01';

            return (
              <article
                key={service.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                tabIndex={0}
                className={`rounded-2xl bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164AF5] cursor-pointer ${
                  isHighlighted
                    ? 'flex flex-col justify-between p-4 border border-[#DCE2F2] shadow-[0_24px_56px_-14px_rgba(20,38,110,0.16)] min-h-[330px]'
                    : 'flex flex-col justify-between p-6 border border-[#E6E9F4] shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)] min-h-[255px] hover:border-[#164AF5]/40'
                }`}
              >
                {isHighlighted ? (
                  <>
                    <div>
                      <div className="relative mb-4 overflow-hidden rounded-xl h-28 bg-[#EBF1FF]">
                        <Image
                          src={blueWaveImg}
                          alt={`${service.title} studio visual`}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>

                      <div className="px-1">
                        <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#090F1E] text-white mb-3">
                          <ServiceIcon name={service.iconName} className="w-4 h-4" />
                        </div>

                        <h3 className="font-display text-[17px] leading-[22px] font-bold text-[#141724] mb-1.5">
                          {service.title}
                        </h3>
                        <p className="text-[12.5px] leading-[18px] text-[#63697C] mb-2">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-1 flex items-center justify-end pt-1">
                      <a
                        href="#process"
                        aria-label={`View ${service.title} in process`}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-[#F3F5FC] text-[#434656]"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="font-display text-[40px] leading-[44px] md:text-[46px] md:leading-[50px] font-bold text-[#E1E5F0] tabular-nums block">
                        {service.index}.
                      </span>
                    </div>

                    <div>
                      <div
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg mb-3 ${
                          isFirstCard
                            ? 'bg-[#EEF2FF] text-[#164AF5]'
                            : 'bg-[#F3F4F9] text-[#686E82]'
                        }`}
                      >
                        <ServiceIcon name={service.iconName} className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-[15px] leading-[21px] font-bold text-[#141724]">
                        {service.shortTitle}
                      </h3>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
