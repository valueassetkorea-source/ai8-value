/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  FileText, 
  PhoneCall, 
  Building2 
} from 'lucide-react';
import { ServiceDetail, ProjectItem } from '../types';
import { PROJECTS_DATA } from '../data/projects';
import { COMPANY_CONFIG } from '../config/company';

import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { ContactForm } from '../components/ContactForm';
import { CTASection } from '../components/CTASection';

interface ServiceDetailProps {
  service: ServiceDetail;
  onNavigate: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailProps> = ({ service, onNavigate }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Filter related projects based on category or service type
  const relatedProjects = PROJECTS_DATA.filter(
    p => p.category === service.relatedPortfolioCategory || p.serviceType === service.id.toUpperCase()
  ).slice(0, 3);

  return (
    <div className="w-full">
      {/* 1. Subpage Hero */}
      <PageHero
        eyebrow={`BUSINESS / SERVICE ${service.number}`}
        titleEn={service.title}
        titleKo={service.titleKo}
        description={service.headline}
        breadcrumbs={[
          { label: "BUSINESS", href: "/services" },
          { label: service.titleKo }
        ]}
        onNavigate={onNavigate}
        bgImageUrl={service.heroImage}
        badge={service.id === 'ai' ? 'AI SMART TECH' : undefined}
      />

      {/* 2. Overview & Detailed Narrative */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="up" delay={0.1}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display">
                  SERVICE OVERVIEW
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111] leading-tight mt-2">
                  {service.headline}
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-[#6B6B6B] leading-relaxed font-light mt-4">
                  {service.fullDescription}
                </p>
              </ScrollReveal>

              {/* Service Scope Grid Badges */}
              <ScrollReveal direction="up" delay={0.2}>
                <div className="pt-4">
                  <div className="text-[11px] font-bold text-[#111111] uppercase tracking-[0.2em] font-display mb-3">
                    SCOPE & CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.scopeList.map((scope, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-sm bg-[#F9F9F9] text-xs font-medium text-[#333333] border border-[#E8E8E8] flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#111111]" />
                        <span>{scope}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="right" delay={0.2}>
                <div className="rounded-sm overflow-hidden border border-[#E8E8E8] relative aspect-[4/3]">
                  <img
                    src={service.heroImage}
                    alt={service.titleKo}
                    className="w-full h-full object-cover grayscale contrast-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="text-[11px] font-bold text-white/60 font-display uppercase tracking-wider">
                        VALUE ASSET SERVICE {service.number}
                      </span>
                      <div className="text-base font-semibold">
                        {service.titleKo} 전문 관리 체계
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOR WHOM SECTION ("이런 고객에게 추천합니다") */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                FOR WHOM
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                이런 고객에게 추천합니다.
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.forWhom.map((item, idx) => (
              <ScrollReveal key={item.number} direction="up" delay={idx * 0.08}>
                <div className="p-8 rounded-sm bg-white border border-[#E8E8E8] h-full flex flex-col justify-between hover:border-[#111111] transition-all">
                  <div>
                    <div className="text-xl font-mono font-bold text-[#111111]/40 mb-6">
                      {item.number}
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] tracking-tight mb-3">
                      {item.target}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICE (제공 서비스 상세) */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                OUR DETAILED SERVICE
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                제공 서비스 세부 내역
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.ourServices.map((cat, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.08}>
                <div className="p-8 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] h-full space-y-4">
                  <div className="text-[11px] font-bold text-[#111111]/40 uppercase tracking-[0.2em] font-display">
                    CATEGORY 0{idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-[#111111] tracking-tight">
                    {cat.category}
                  </h3>
                  <ul className="space-y-3 pt-2">
                    {cat.items.map((it, itIdx) => (
                      <li key={itIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                SERVICE WORKFLOW
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                서비스 추진 절차 (Process)
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {service.process.map((step, idx) => (
              <ScrollReveal key={step.step} direction="up" delay={idx * 0.06}>
                <div className="p-6 rounded-sm bg-white border border-[#E8E8E8] h-full flex flex-col justify-between hover:border-[#111111] transition-all">
                  <div>
                    <div className="text-lg font-mono font-bold text-[#111111] mb-4">
                      {step.step}
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#111111] mb-2 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#6B6B6B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RELATED PORTFOLIO */}
      {relatedProjects.length > 0 && (
        <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                  RELATED PORTFOLIO
                </div>
                <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#111111]">
                  관련 수행 실적
                </h2>
              </div>
              <button
                onClick={() => onNavigate('/portfolio')}
                className="text-xs font-semibold uppercase tracking-wider text-[#111111] hover:underline inline-flex items-center gap-1 font-display"
              >
                <span>View All Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  onSelect={(p) => setSelectedProject(p)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. REQUEST CONTACT FORM */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
              REQUEST PROPOSAL
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#111111]">
              {service.titleKo} 제안서 및 견적 요청
            </h2>
            <p className="text-xs sm:text-sm text-[#6B6B6B] mt-2 font-light">
              담당 전문 컨설턴트가 24시간 이내에 최적의 견적과 인력 배치 계획안을 보내드립니다.
            </p>
          </div>

          <ContactForm initialServiceType={service.titleKo} />
        </div>
      </section>

      {/* Pre-footer CTA */}
      <CTASection onNavigate={onNavigate} />

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateToContact={() => onNavigate('/contact')}
      />
    </div>
  );
};
