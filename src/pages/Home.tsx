/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Cpu, 
  HeartHandshake, 
  Building2, 
  Layers, 
  CheckCircle2, 
  Wrench, 
  Award,
  ChevronRight
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICES_DATA } from '../data/services';
import { PROJECTS_DATA } from '../data/projects';
import { CORE_VALUES } from '../data/companyData';
import { ProjectCategory, ProjectItem } from '../types';

import { ScrollReveal } from '../components/ScrollReveal';
import { StatsCounterSection } from '../components/StatsCounter';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { AICapabilitiesSection } from '../components/AICapabilitiesSection';
import { CTASection } from '../components/CTASection';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomeProps> = ({ onNavigate }) => {
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState<ProjectCategory>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: "ALL", value: "ALL" },
    { label: "OFFICE", value: "OFFICE" },
    { label: "COMMERCIAL", value: "COMMERCIAL" },
    { label: "LOGISTICS", value: "LOGISTICS" },
    { label: "RESIDENTIAL", value: "RESIDENTIAL" },
    { label: "MIXED-USE", value: "MIXED-USE" }
  ];

  const filteredProjects = selectedPortfolioCategory === 'ALL'
    ? PROJECTS_DATA.slice(0, 6)
    : PROJECTS_DATA.filter(p => p.category === selectedPortfolioCategory);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION (85vh~100vh) */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center pt-32 sm:pt-40 pb-16 bg-white overflow-hidden border-b border-[#E8E8E8]">
        {/* Status Indicator (Top Right) */}
        <div className="absolute top-36 sm:top-40 right-6 sm:right-12 hidden md:flex flex-col items-end gap-1.5 z-10 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#111111]/40 font-display">
            Status: Innovation
          </span>
          <div className="w-24 h-[1px] bg-[#111111]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.4em] uppercase text-[#111111]/40 mb-6 block font-display">
                Total Real Estate Management Company
              </span>
            </motion.div>

            {/* Giant Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[46px] sm:text-[68px] lg:text-[82px] leading-[1.05] font-semibold tracking-[-0.03em] mb-8 text-[#111111] font-display"
            >
              Building Value,
              <br />
              <span>Managing the Future.</span>
            </motion.h1>

            {/* Sub copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg md:text-xl text-[#6B6B6B] font-light leading-relaxed mb-10 max-w-2xl"
            >
              공간을 관리하는 것을 넘어 자산의 가치를 극대화합니다.
              <span className="block text-xs sm:text-sm text-[#888888] mt-1 font-normal">
                FM(시설) · PM(임대) · AM(자산운용) · AI 스마트빌딩 통합 솔루션
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                id="hero-services-cta"
                onClick={() => onNavigate('/services')}
                className="bg-[#111111] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-sm text-[14px] font-medium flex items-center gap-3 hover:bg-black transition-colors"
              >
                <span>사업분야 보기</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-about-cta"
                onClick={() => onNavigate('/about')}
                className="border border-[#E8E8E8] bg-white text-[#111111] px-8 sm:px-10 py-4 sm:py-5 rounded-sm text-[14px] font-medium hover:bg-[#F9F9F9] transition-colors"
              >
                <span>회사소개</span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STATS KPI SECTION */}
      <StatsCounterSection />

      {/* 3. 01 — COMPANY SECTION (Sharp 4-Col Grid) */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-3">
                01 — COMPANY
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111111] leading-[1.15] mb-5">
                공간을 관리하는 것을 넘어
                <br />
                자산의 가치를 높입니다.
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed font-light">
                밸류에셋코리아는 2012년 설립 이래 대한민국 핵심 오피스, 복합몰, 물류센터의 안전과 운영 효율을 책임져 왔습니다. 정밀한 기술력과 투명한 수지 정산, 그리고 차세대 AI 관제 시스템으로 고객 자산의 기대 수익을 뛰어넘는 가치를 만듭니다.
              </p>
            </ScrollReveal>
          </div>

          {/* 4 Architectural Separator Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-b border-[#E8E8E8] py-8 lg:py-12">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.number}
                className={`flex flex-col justify-between py-6 sm:py-4 lg:py-0 ${
                  idx !== 0 ? 'lg:border-l lg:border-[#E8E8E8] lg:px-8' : 'lg:pr-8'
                } ${idx % 2 !== 0 ? 'sm:border-l sm:border-[#E8E8E8] sm:pl-6 lg:pl-8' : 'sm:pr-6 lg:pr-8'} border-b sm:border-b-0 border-[#E8E8E8] last:border-b-0 group cursor-pointer`}
              >
                <div>
                  <span className="text-[11px] font-mono text-[#111111]/40 font-bold block mb-4">
                    {val.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#111111] mb-1">
                    {val.titleKo}
                  </h3>
                  <div className="text-xs text-[#888888] font-display uppercase tracking-wider mb-3">
                    {val.titleEn}
                  </div>
                  <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* About Quick Link */}
          <div className="mt-10 flex justify-end">
            <button
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#111111] hover:text-[#2563EB] transition-colors group font-display"
            >
              <span>About Us Detail</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. 02 — BUSINESS SECTION */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <ScrollReveal direction="up" delay={0.1}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-3">
                  02 — BUSINESS & SERVICES
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111111] leading-tight">
                  통합 부동산 관리 서비스
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal direction="up" delay={0.3}>
              <p className="text-sm sm:text-base text-[#6B6B6B] max-w-md font-light">
                자산의 물리적 생명력을 지키는 FM부터 임대 수익을 창출하는 PM, 전체 포트폴리오 가치를 극대화하는 AM까지 포괄적인 솔루션을 제공합니다.
              </p>
            </ScrollReveal>
          </div>

          {/* 7 Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <ScrollReveal key={service.id} direction="up" delay={idx * 0.06}>
                <ServiceCard service={service} onNavigate={onNavigate} />
              </ScrollReveal>
            ))}

            {/* Inquire Card CTA (fills the 8th slot in 3-col grid) */}
            <ScrollReveal direction="up" delay={0.4}>
              <div className="p-8 rounded-sm bg-[#111111] text-white border border-[#222222] flex flex-col justify-between h-full relative overflow-hidden">
                <div>
                  <div className="text-[11px] font-bold text-white/50 uppercase font-display tracking-[0.2em] mb-6">
                    CUSTOM SOLUTION
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    맞춤형 종합 관리 제안
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAAAAA] leading-relaxed">
                    귀사의 건물 특성과 예산에 맞춘 최적의 통합 용역 및 인력 배치 제안서를 무료로 받아보세요.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#333333]">
                  <button
                    onClick={() => onNavigate('/contact')}
                    className="w-full py-4 rounded-sm bg-white text-[#111111] font-semibold text-xs hover:bg-[#F0F0F0] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>온라인 견적 문의하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. WHY US SECTION */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Col (5 cols) */}
            <div className="lg:col-span-5 sticky top-32">
              <ScrollReveal direction="up" delay={0.1}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-3">
                  WHY VALUE ASSET
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111111] leading-tight mb-6">
                  선택받는 이유,
                  <br />
                  결과로 증명합니다.
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3}>
                <p className="text-sm sm:text-base text-[#6B6B6B] font-light leading-relaxed mb-8">
                  표준화된 시스템과 전문 인력, 그리고 디지털 스마트 관제를 결합하여 대한민국 유수의 부동산 펀드와 소유주들이 가장 신뢰하는 파트너로 자리 잡았습니다.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.4}>
                <div className="p-6 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] space-y-3">
                  <div className="text-[11px] font-bold text-[#111111] uppercase tracking-[0.2em] font-display">
                    CERTIFIED EXCELLENCE
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#555555]">
                    <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                    <span>ISO 45001 안전보건경영시스템 공식 인증</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#555555]">
                    <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                    <span>한국부동산원 우수 부동산서비스사업자 인증</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Pillars (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              {[
                {
                  number: "01",
                  titleEn: "Experience",
                  titleKo: "다양한 유형의 자산관리 경험",
                  desc: "오피스, 물류, 상업시설, 주상복합 등 58개 이상 현장의 실무 운영 노하우를 바탕으로 자산별 특화 매뉴얼을 적용합니다."
                },
                {
                  number: "02",
                  titleEn: "Professional",
                  titleKo: "특급 엔지니어 및 전문인력 기반",
                  desc: "기계·전기·소방 공인 자격자 및 투자자산운용사 등 140여 명의 검증된 정규직 전문 기술 인력이 상주하여 현장을 지킵니다."
                },
                {
                  number: "03",
                  titleEn: "Standardized System",
                  titleKo: "표준화된 운영 시스템",
                  desc: "24/365 비상 대응 SOP, 일일 점검 체크리스트, 매월 데이터 기반 투명한 수지 결산으로 빈틈없는 관리를 실현합니다."
                },
                {
                  number: "04",
                  titleEn: "Smart Technology",
                  titleKo: "AI 기반 Smart FM 혁신",
                  desc: "IoT 진동/온도 센서와 LLM 보고서 자동 생성, 비전 AI 결함 감지를 도입해 선제적 예지 보전으로 비용을 절감합니다."
                },
                {
                  number: "05",
                  titleEn: "Client First",
                  titleKo: "고객 감동 맞춤형 서비스",
                  desc: "소유주 전담 PM 매니저 배치 및 입주사 30분 긴급 대응 VOC 체계를 통해 입주사 재계약률 95% 이상을 달성하고 있습니다."
                }
              ].map((pillar, idx) => (
                <ScrollReveal key={pillar.number} direction="up" delay={idx * 0.08}>
                  <div className="p-6 rounded-sm bg-white border border-[#E8E8E8] hover:border-[#111111] transition-all flex flex-col sm:flex-row items-start gap-6 group">
                    <div className="text-lg font-mono font-bold text-[#111111]/40 group-hover:text-[#111111] transition-colors shrink-0">
                      {pillar.number}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">
                          {pillar.titleKo}
                        </h3>
                        <span className="text-xs font-medium text-[#888888] font-display">
                          ({pillar.titleEn})
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 03 — PORTFOLIO SECTION */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header & Dynamic Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <ScrollReveal direction="up" delay={0.1}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-3">
                  03 — PORTFOLIO & TRACK RECORD
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111111] leading-tight">
                  결과로 증명합니다.
                </h2>
              </ScrollReveal>
            </div>

            {/* Filter Buttons */}
            <ScrollReveal direction="up" delay={0.3}>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-sm bg-white border border-[#E0E0E0]">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedPortfolioCategory(cat.value)}
                    className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold font-display tracking-widest uppercase transition-all ${
                      selectedPortfolioCategory === cat.value
                        ? 'bg-[#111111] text-white'
                        : 'text-[#666666] hover:text-[#111111] hover:bg-[#F5F5F5]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>

          {/* View All Portfolio Button */}
          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('/portfolio')}
              className="px-8 py-4 rounded-sm bg-white border border-[#111111] text-[#111111] text-xs font-semibold tracking-wider uppercase hover:bg-[#111111] hover:text-white transition-all inline-flex items-center gap-2 font-display"
            >
              <span>전체 수행실적 포트폴리오 보기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. AI / SMART FM SECTION */}
      <AICapabilitiesSection onNavigate={onNavigate} />

      {/* 8. 04 — CONTACT SECTION */}
      <CTASection onNavigate={onNavigate} />

      {/* Project Quick View Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateToContact={() => onNavigate('/contact')}
      />
    </div>
  );
};
