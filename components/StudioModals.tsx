'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CREATOR_PLAYBOOKS,
  type CaseStudyItem,
} from '@/lib/academy-data';

export type ActiveModalType =
  | { type: 'none' }
  | { type: 'apply' }
  | { type: 'case-study'; study: CaseStudyItem }
  | { type: 'playbooks' }
  | { type: 'legal'; tab: 'privacy' | 'terms' };

interface StudioModalsProps {
  modal: ActiveModalType;
  onClose: () => void;
  onSwitchToApply: () => void;
}

interface SavedApplication {
  fullName: string;
  email: string;
  platform: string;
  handle: string;
  audienceSize: string;
  topic: string;
  submittedAt: string;
}

export function StudioModals({
  modal,
  onClose,
  onSwitchToApply,
}: StudioModalsProps) {
  useEffect(() => {
    if (modal.type === 'none') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#070B14]/80 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D1324] border border-[#1C243B] text-white shadow-2xl">
        {modal.type === 'apply' && <PartnerApplicationPanel onClose={onClose} />}
        {modal.type === 'case-study' && (
          <CaseStudyDeepDivePanel
            initialStudy={modal.study}
            onClose={onClose}
            onApply={onSwitchToApply}
          />
        )}
        {modal.type === 'playbooks' && (
          <PlaybooksPanel onClose={onClose} onApply={onSwitchToApply} />
        )}
        {modal.type === 'legal' && (
          <LegalPanel initialTab={modal.tab} onClose={onClose} />
        )}
      </div>
    </div>
  );
}

function ModalHeader({
  kicker,
  title,
  onClose,
}: {
  kicker: string;
  title: string;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-6 md:p-8 pb-4 border-b border-[#1C243B]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B9C3FF] mb-1">
          {kicker}
        </p>
        <h3 className="font-display text-2xl font-extrabold text-white">{title}</h3>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#13192B] border border-[#1C243B] text-[#B4B9CE] hover:text-white hover:bg-[#1B2238] cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function PartnerApplicationPanel({ onClose }: { onClose: () => void }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('YouTube');
  const [handle, setHandle] = useState('');
  const [audienceSize, setAudienceSize] = useState('25K – 100K');
  const [topic, setTopic] = useState('');
  const [error, setError] = useState('');
  const [savedApp, setSavedApp] = useState<SavedApplication | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem('influic_partner_application');
      return raw ? (JSON.parse(raw) as SavedApplication) : null;
    } catch {
      return null;
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!handle.trim()) {
      setError('Please include your primary channel handle or URL.');
      return;
    }
    if (!topic.trim()) {
      setError('Tell us briefly what skill or niche you want to teach.');
      return;
    }

    setError('');
    const payload: SavedApplication = {
      fullName: fullName.trim(),
      email: email.trim(),
      platform,
      handle: handle.trim(),
      audienceSize,
      topic: topic.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    try {
      window.localStorage.setItem(
        'influic_partner_application',
        JSON.stringify(payload)
      );
    } catch {
      // ignore storage failure
    }
    setSavedApp(payload);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem('influic_partner_application');
    } catch {
      // ignore
    }
    setSavedApp(null);
  };

  return (
    <div>
      <ModalHeader
        kicker="Partnership Application"
        title="Partner With Influic"
        onClose={onClose}
      />

      {savedApp ? (
        <div className="p-6 md:p-8 space-y-6">
          <div className="p-5 rounded-2xl bg-[#1146F5]/15 border border-[#1146F5]/40 flex items-start gap-4">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1146F5] text-white shrink-0">
              <Check className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-display text-lg font-bold text-white">
                Application Received for {savedApp.fullName}
              </h4>
              <p className="text-sm text-[#B4B9CE] mt-1">
                Our studio partnerships team reviews applications within 48 hours and will reach out to{' '}
                <span className="text-white font-medium">{savedApp.email}</span>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#070B14] border border-[#1C243B] rounded-2xl p-5">
            <div>
              <p className="text-xs text-[#B4B9CE]">Channel &amp; Handle</p>
              <p className="font-semibold text-white mt-0.5">
                {savedApp.platform} · {savedApp.handle}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#B4B9CE]">Audience Tier</p>
              <p className="font-semibold text-white mt-0.5 tabular-nums">
                {savedApp.audienceSize}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-[#B4B9CE]">Proposed Academy Focus</p>
              <p className="font-medium text-white mt-0.5">{savedApp.topic}</p>
            </div>
            <div className="sm:col-span-2 pt-2 border-t border-[#1C243B] text-xs text-[#B4B9CE]">
              Submitted {savedApp.submittedAt} · 70/30 Revenue Split · Zero Upfront Fees
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-full bg-[#13192B] border border-[#1C243B] text-xs font-semibold text-[#B4B9CE] hover:text-white cursor-pointer"
            >
              Submit Another Application
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
          <p className="text-sm text-[#B4B9CE]">
            We fund 100% of production, custom LMS engineering, and launch marketing. You retain 100% IP ownership and 70% of net profits.
          </p>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-sm text-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
              <span>Full Name</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aarav Mehta"
                className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white placeholder:text-[#747688] focus:outline-none focus:border-[#1146F5]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
              <span>Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@creatorstudio.com"
                className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white placeholder:text-[#747688] focus:outline-none focus:border-[#1146F5]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
              <span>Primary Platform</span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white focus:outline-none focus:border-[#1146F5]"
              >
                <option value="YouTube">YouTube</option>
                <option value="Instagram">Instagram</option>
                <option value="X / Twitter">X / Twitter</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
              <span>Creator Handle</span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@aarav.edits"
                className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white placeholder:text-[#747688] focus:outline-none focus:border-[#1146F5]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
              <span>Audience Size</span>
              <select
                value={audienceSize}
                onChange={(e) => setAudienceSize(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white focus:outline-none focus:border-[#1146F5]"
              >
                <option value="25K – 100K">25K – 100K</option>
                <option value="100K – 500K">100K – 500K</option>
                <option value="500K – 1M+">500K – 1M+</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#F0EFFD]">
            <span>Niche &amp; Academy Concept</span>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Mobile filmmaking & color grading academy for short-form creators..."
              className="px-3.5 py-2.5 rounded-xl bg-[#070B14] border border-[#1C243B] text-sm text-white placeholder:text-[#747688] focus:outline-none focus:border-[#1146F5] resize-none"
            />
          </label>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#B4B9CE]">
              <ShieldCheck className="w-4 h-4 text-[#B9C3FF]" />
              100% IP ownership · Zero upfront fees
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              <span>Submit Partnership Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function CaseStudyDeepDivePanel({
  initialStudy,
  onClose,
  onApply,
}: {
  initialStudy: CaseStudyItem;
  onClose: () => void;
  onApply: () => void;
}) {
  const [selectedId, setSelectedId] = useState(initialStudy.id);
  const study = CASE_STUDIES.find((s) => s.id === selectedId) ?? initialStudy;

  return (
    <div>
      <ModalHeader
        kicker={`Academy Case Study · ${study.niche}`}
        title={study.name}
        onClose={onClose}
      />

      <div className="p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          {CASE_STUDIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                item.id === study.id
                  ? 'bg-[#1146F5] text-white'
                  : 'bg-[#070B14] border border-[#1C243B] text-[#B4B9CE] hover:text-white'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#070B14] border border-[#1C243B]">
            <p className="text-xs text-[#B4B9CE]">Launch Velocity</p>
            <p className="text-sm font-bold text-white mt-1 tabular-nums">
              {study.launchDuration}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#070B14] border border-[#1C243B]">
            <p className="text-xs text-[#B4B9CE]">Engagement</p>
            <p className="text-sm font-bold text-white mt-1 tabular-nums">
              {study.completionRate}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#070B14] border border-[#1C243B]">
            <p className="text-xs text-[#B4B9CE]">Cohort Pricing</p>
            <p className="text-sm font-bold text-white mt-1 tabular-nums">
              {study.cohortPrice}
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B9C3FF] mb-3">
            Execution Highlights
          </h4>
          <ul className="space-y-2.5">
            {study.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-[#F0EFFD]">
                <Check className="w-4 h-4 text-[#1D56FF] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B9C3FF] mb-3">
            Curriculum Architecture
          </h4>
          <div className="divide-y divide-[#1C243B] rounded-2xl bg-[#070B14] border border-[#1C243B] px-4">
            {study.modules.map((mod) => (
              <div
                key={mod.title}
                className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <span className="font-medium text-white">{mod.title}</span>
                <span className="font-mono text-xs text-[#B4B9CE] tabular-nums">
                  {mod.lessons} lessons · {mod.duration}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onApply}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            <span>Build an Academy Like {study.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PlaybooksPanel({
  onClose,
  onApply,
}: {
  onClose: () => void;
  onApply: () => void;
}) {
  const [selectedId, setSelectedId] = useState(CREATOR_PLAYBOOKS[0].id);
  const playbook =
    CREATOR_PLAYBOOKS.find((p) => p.id === selectedId) ?? CREATOR_PLAYBOOKS[0];

  return (
    <div>
      <ModalHeader
        kicker="Studio Resources"
        title="Creator Academy Playbooks"
        onClose={onClose}
      />

      <div className="p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {CREATOR_PLAYBOOKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                item.id === playbook.id
                  ? 'bg-[#1146F5] text-white'
                  : 'bg-[#070B14] border border-[#1C243B] text-[#B4B9CE] hover:text-white'
              }`}
            >
              {item.number}. {item.title.split(' ').slice(0, 3).join(' ')}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#070B14] border border-[#1C243B] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B9C3FF]">
            <BookOpen className="w-4 h-4" />
            <span>Playbook {playbook.number}</span>
            <span aria-hidden="true">·</span>
            <span>{playbook.readTime}</span>
          </div>
          <h4 className="font-display text-xl font-bold text-white">
            {playbook.title}
          </h4>
          <p className="text-sm text-[#B4B9CE]">{playbook.summary}</p>
          <ul className="space-y-2.5 pt-2 border-t border-[#1C243B]">
            {playbook.keyTakeaways.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-white">
                <Check className="w-4 h-4 text-[#1D56FF] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onApply}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            <span>Partner With Our Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function LegalPanel({
  initialTab,
  onClose,
}: {
  initialTab: 'privacy' | 'terms';
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'privacy' | 'terms'>(initialTab);

  return (
    <div>
      <ModalHeader
        kicker="Influic Studio Governance"
        title={tab === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        onClose={onClose}
      />

      <div className="p-6 md:p-8 space-y-5">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#070B14] border border-[#1C243B]">
          <button
            type="button"
            onClick={() => setTab('privacy')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'privacy' ? 'bg-[#1146F5] text-white' : 'text-[#B4B9CE]'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setTab('terms')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              tab === 'terms' ? 'bg-[#1146F5] text-white' : 'text-[#B4B9CE]'
            }`}
          >
            Terms of Service
          </button>
        </div>

        {tab === 'privacy' ? (
          <div className="space-y-3 text-sm text-[#B4B9CE] leading-relaxed">
            <p>
              Influic collects only the contact details and creator channel information you voluntarily provide when submitting a partnership inquiry.
            </p>
            <p>
              We never sell creator lists, student rosters, or audience analytics to third parties. All academy student databases remain strictly under the joint brand property of the partnering creator.
            </p>
            <p>
              To request deletion of a submitted partner application, reach out via the Contact Us application drawer at any time.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-[#B4B9CE] leading-relaxed">
            <p>
              Creator partnerships operate under a transparent 70/30 net revenue split unless otherwise specified in a bespoke studio agreement. Creators retain 100% ownership of original course IP and brand marks.
            </p>
            <p>
              Influic funds upfront production, custom LMS engineering, and agreed launch acquisition campaigns with zero out-of-pocket fees to approved creator partners.
            </p>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-white text-[#070B14] text-sm font-semibold hover:opacity-90 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
