'use client';

import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/academy-data';

interface FaqSectionProps {
  onOpenApply: () => void;
}

export function FaqSection({ onOpenApply }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="faq-gradient-surface text-[#191B25] pt-20 md:pt-24 pb-16 md:pb-24"
    >
      <div className="w-full max-w-[680px] mx-auto px-5 md:px-6">
        <div className="flex flex-col items-center text-center gap-2.5 mb-11 md:mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A4AF5]">
            Partner FAQ
          </span>
          <h2 className="font-display text-[36px] leading-[40px] tracking-[-0.8px] md:text-[48px] md:leading-[52px] md:tracking-[-1px] font-extrabold text-[#111524]">
            Frequently Asked
            <br />
            Questions
          </h2>
          <p className="text-[14px] leading-[20px] text-[#5B6278] text-pretty">
            Everything you need to know about partnering with Influic.
          </p>
          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#164AF5] hover:underline mt-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164AF5] rounded-sm"
          >
            <span>Chat with our team</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Exclusive Accordion Group */}
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-white/90 shadow-[0_10px_30px_-10px_rgba(9,22,74,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left text-[14.5px] md:text-[15px] font-semibold text-[#141724] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164AF5] rounded-2xl"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[#4B5268] shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#4B5268] shrink-0" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <div className="pt-3.5 border-t border-[#ECEDF4]">
                      <p className="text-[13.5px] leading-[20px] text-[#5B6278]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
