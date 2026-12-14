'use client';

import React, { useState } from 'react';
import { HeroSection } from './HeroSection';
import { StudioStatsSection } from './StudioStatsSection';
import { ServicesSection } from './ServicesSection';
import { CaseStudySection } from './CaseStudySection';
import { ProcessAndApplySection } from './ProcessAndApplySection';
import { FaqSection } from './FaqSection';
import { FooterSection } from './FooterSection';
import { StudioModals, type ActiveModalType } from './StudioModals';
import { type CaseStudyItem } from '@/lib/academy-data';

export function InfluicStudioApp() {
  const [modal, setModal] = useState<ActiveModalType>({ type: 'none' });

  const openApply = () => setModal({ type: 'apply' });
  const openCaseStudy = (study: CaseStudyItem) =>
    setModal({ type: 'case-study', study });
  const openPlaybooks = () => setModal({ type: 'playbooks' });
  const openLegal = (tab: 'privacy' | 'terms') =>
    setModal({ type: 'legal', tab });

  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection onOpenApply={openApply} />
      <main className="flex-1">
        <StudioStatsSection />
        <ServicesSection />
        <CaseStudySection onOpenCaseStudy={openCaseStudy} />
        <ProcessAndApplySection onOpenApply={openApply} />
        <FaqSection onOpenApply={openApply} />
      </main>
      <FooterSection
        onOpenPlaybooks={openPlaybooks}
        onOpenLegal={openLegal}
        onOpenApply={openApply}
      />
      <StudioModals
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        onSwitchToApply={openApply}
      />
    </div>
  );
}
