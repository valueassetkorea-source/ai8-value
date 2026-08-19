/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SERVICES_DATA } from '../data/services';
import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceCard } from '../components/ServiceCard';
import { CTASection } from '../components/CTASection';

interface ServicesOverviewProps {
  onNavigate: (path: string) => void;
}

export const ServicesOverviewPage: React.FC<ServicesOverviewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="BUSINESS & SERVICES"
        titleEn="Integrated Real Estate Services"
        titleKo="자산의 시작부터 끝까지, 통합 부동산 관리 솔루션"
        description="시설관리(FM), 임대·수지관리(PM), 자산운용(AM), 보안·미화 및 차세대 AI 스마트빌딩까지 모든 부동산 운영 프로세스를 원스톱으로 책임집니다."
        breadcrumbs={[
          { label: "BUSINESS", href: "/services" },
          { label: "사업분야 전체" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop"
      />

      {/* 2. Services Grid */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES_DATA.map((service, idx) => (
              <ScrollReveal key={service.id} direction="up" delay={idx * 0.08}>
                <ServiceCard service={service} onNavigate={onNavigate} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pre-footer CTA */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
};
