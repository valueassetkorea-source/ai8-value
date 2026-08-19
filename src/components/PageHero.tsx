/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Breadcrumb } from './Breadcrumb';
import { ScrollReveal } from './ScrollReveal';

interface PageHeroProps {
  eyebrow: string;
  titleEn: string;
  titleKo: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  onNavigate: (href: string) => void;
  badge?: string;
  bgImageUrl?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  titleEn,
  titleKo,
  description,
  breadcrumbs,
  onNavigate,
  badge,
  bgImageUrl
}) => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white border-b border-[#E8E8E8] overflow-hidden">
      {/* Background Architectural Accent Pattern */}
      {bgImageUrl && (
        <div className="absolute inset-0 opacity-[0.05] bg-center bg-cover pointer-events-none mix-blend-multiply" style={{ backgroundImage: `url(${bgImageUrl})` }} />
      )}

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Breadcrumb items={breadcrumbs} onNavigate={onNavigate} />

        <div className="max-w-4xl">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display">
                {eyebrow}
              </span>
              {badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#111111] text-white">
                  {badge}
                </span>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] text-[#111111] font-display leading-[1.05] mb-4">
              {titleEn}
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#111111] mb-5 tracking-tight">
              {titleKo}
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4}>
            <p className="text-sm sm:text-base md:text-lg text-[#6B6B6B] leading-relaxed max-w-2xl font-light">
              {description}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
