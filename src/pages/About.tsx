/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  HeartHandshake, 
  Cpu, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Car, 
  Train, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Compass, 
  Users
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { CEO_MESSAGE, CORE_VALUES, COMPANY_VISION, ORGANIZATION_CHART } from '../data/companyData';
import { HISTORY_DATA } from '../data/history';

import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';
import { BrandLogo, HumanSymbolIcon } from '../components/BrandLogo';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutProps> = ({ onNavigate }) => {
  // Handle hash scrolling
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, []);

  return (
    <div className="w-full">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="ABOUT VALUE ASSET KOREA"
        titleEn="Creating Value Beyond Management."
        titleKo="공간의 가치를 넘어 자산의 미래를 완성합니다."
        description="밸류에셋코리아는 시설(FM), 임대(PM), 자산운용(AM) 및 최첨단 AI 스마트빌딩 솔루션을 통합 제공하는 대한민국 대표 종합 부동산 자산관리 전문기업입니다."
        breadcrumbs={[
          { label: "COMPANY", href: "/about" },
          { label: "회사소개" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
      />

      {/* 2. Company Overview & Philosophy */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Image & Stats */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="left" delay={0.1}>
                <div className="relative rounded-sm overflow-hidden border border-[#E8E8E8]">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
                    alt="밸류에셋코리아 본사 및 기술 회의"
                    className="w-full h-[380px] sm:h-[460px] object-cover grayscale contrast-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                    <div className="text-white">
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60 font-display mb-1">
                        ESTABLISHED IN 2012
                      </div>
                      <div className="text-lg font-semibold">
                        14년 무사고 신뢰의 종합 자산관리 파트너
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Overview Text */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="right" delay={0.2}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display">
                  OVERVIEW & IDENTITY
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111] leading-tight mt-2 mb-6">
                  기술과 데이터로 완성하는
                  <br />
                  부동산 자산의 지속 가능한 생명력
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed font-light">
                  <p>
                    부동산은 단순한 건축 구조물이 아닌, 사람들의 일상이 머물고 막대한 자본이 운용되는 핵심 자산입니다. 밸류에셋코리아는 설립 이래 건물의 전 생애주기(Life Cycle)에 걸친 리스크를 선제적으로 제거하고 소유주의 수익성을 극대화해 왔습니다.
                  </p>
                  <p>
                    공인된 기술 자격(기계·전기·소방)을 보유한 140여 명의 엔지니어와 자체 개발한 AI 스마트 관제 플랫폼을 통해, 단순 도급 용역을 넘어선 진정한 의미의 '자산 가치 제고(Value-Add)'를 실현합니다.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.3}>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8]">
                    <div className="text-[28px] font-semibold text-[#111111] font-display leading-none">58+</div>
                    <div className="text-[11px] uppercase tracking-widest font-bold text-[#111111]/40 font-display mt-2">Managed Assets</div>
                  </div>
                  <div className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8]">
                    <div className="text-[28px] font-semibold text-[#111111] font-display leading-none">125만㎡+</div>
                    <div className="text-[11px] uppercase tracking-widest font-bold text-[#111111]/40 font-display mt-2">Managed Area</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CEO MESSAGE */}
      <section id="ceo" className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                LEADERSHIP & PHILOSOPHY
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                CEO Message
              </h2>
            </ScrollReveal>
          </div>

          <div className="bg-white rounded-sm border border-[#E8E8E8] p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left CEO Profile Card (4 cols) */}
              <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
                <ScrollReveal direction="up" delay={0.1}>
                  <div className="w-56 h-72 sm:w-64 sm:h-80 rounded-sm overflow-hidden bg-[#EEEEEE] border border-[#DDDDDD] mb-6 relative">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                      alt={CEO_MESSAGE.name}
                      className="w-full h-full object-cover grayscale contrast-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                      <span className="text-[10px] font-mono text-white tracking-wider uppercase">
                        VALUE ASSET KOREA CEO
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-semibold text-[#111111] tracking-tight">
                      {CEO_MESSAGE.name}
                    </div>
                    <div className="text-xs font-semibold text-[#111111]">
                      {CEO_MESSAGE.title}
                    </div>
                    <div className="text-[11px] text-[#888888] font-display">
                      {CEO_MESSAGE.englishTitle}
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right CEO Letter (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                <ScrollReveal direction="up" delay={0.2}>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#111111] tracking-tight leading-snug">
                    "{CEO_MESSAGE.greeting}"
                  </h3>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={0.3}>
                  <div className="space-y-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed font-light">
                    {CEO_MESSAGE.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </ScrollReveal>

                {/* Quote Box & Signature area */}
                <ScrollReveal direction="up" delay={0.4}>
                  <div className="pt-6 mt-6 border-t border-[#F0F0F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm font-medium text-[#111111] italic">
                      "{CEO_MESSAGE.quote}"
                    </div>

                    <div className="text-right">
                      <div className="text-[11px] text-[#888888] uppercase tracking-wider font-display">밸류에셋코리아 대표이사</div>
                      <div className="text-lg font-semibold tracking-wider text-[#111111] mt-0.5">
                        {CEO_MESSAGE.name} <span className="text-xs font-normal text-[#888888] font-sans">(서명)</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISION & ESG PILLARS */}
      <section id="vision" className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                VISION & CORE VALUES
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                {COMPANY_VISION.mainVision}
              </h2>
              <p className="text-sm sm:text-base text-[#6B6B6B] mt-4 font-light">
                {COMPANY_VISION.subVision}
              </p>
            </ScrollReveal>
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {COMPANY_VISION.pillars.map((pillar, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.08}>
                <div className="p-8 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] h-full flex flex-col justify-between hover:border-[#111111] transition-colors">
                  <div>
                    <div className="w-8 h-8 rounded-sm bg-[#111111] text-white flex items-center justify-center text-xs font-mono font-bold mb-6">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#111111] mb-2 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Core Values 4-Grid */}
          <div className="p-8 sm:p-12 rounded-sm bg-[#111111] text-white">
            <div className="text-[11px] font-bold tracking-[0.3em] text-white/40 uppercase font-display mb-4">
              4 CORE VALUES
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-8 tracking-tight">
              밸류에셋코리아가 지켜온 4대 경영 원칙
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val) => (
                <div key={val.number} className="p-6 rounded-sm bg-[#1A1A1A] border border-[#2A2A2A] space-y-2.5">
                  <div className="text-xs font-mono font-bold text-white/50">{val.number}</div>
                  <div className="text-base font-semibold text-white">{val.titleKo}</div>
                  <div className="text-[11px] text-[#888888] font-display uppercase tracking-wider">{val.titleEn}</div>
                  <p className="text-xs text-[#AAAAAA] leading-relaxed pt-1">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4-B. Corporate Identity (CI) Showcase */}
          <div id="ci" className="mt-16 pt-16 border-t border-[#E8E8E8]">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                CORPORATE IDENTITY
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#111111] tracking-tight mb-8">
                브랜드 심볼 & CI 시스템
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Logo Presentation Box */}
              <div className="lg:col-span-5 bg-[#F9F9F9] border border-[#E8E8E8] rounded-sm p-8 sm:p-10 flex flex-col justify-between items-center text-center">
                <div className="my-auto py-8 flex flex-col items-center gap-3">
                  <img 
                    src="/my-logo.png" 
                    alt="HUMAN 공식 CI 로고" 
                    className="h-16 sm:h-20 w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/logo.svg";
                    }}
                  />
                  <div className="text-xs font-bold text-[#111111] tracking-wider uppercase font-display mt-2">
                    밸류에셋코리아 (VALUE ASSET)
                  </div>
                </div>
                <div className="w-full pt-6 border-t border-[#E8E8E8] flex items-center justify-between text-xs text-[#777777] font-mono">
                  <span>OFFICIAL CI LOGO</span>
                  <span className="font-bold text-[#111111]">VALUE ASSET KOREA</span>
                </div>
              </div>

              {/* Symbol Meaning & Design Logic */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-sm bg-white border border-[#E8E8E8] flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-8 rounded-sm bg-[#0A186D] text-white flex items-center justify-center font-bold text-xs mb-4">
                      H
                    </div>
                    <h4 className="text-base font-semibold text-[#111111] mb-1.5">신뢰와 기술력 (Navy 'H')</h4>
                    <p className="text-xs text-[#666666] leading-relaxed">
                      딥 네이비(Navy Blue)는 흔들림 없는 안전성과 전문 엔지니어링 기술력, 그리고 고객과의 굳건한 신뢰를 상징합니다.
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-[#888888] pt-4">#0A186D · TRUST & TECH</div>
                </div>

                <div className="p-6 rounded-sm bg-white border border-[#E8E8E8] flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-8 rounded-sm bg-[#E62408] text-white flex items-center justify-center font-bold text-xs mb-4">
                      M
                    </div>
                    <h4 className="text-base font-semibold text-[#111111] mb-1.5">가치 창출 & 열정 (Red 'M')</h4>
                    <p className="text-xs text-[#666666] leading-relaxed">
                      비비드 레드(Vibrant Red)는 자산 가치를 극대화하는 혁신적 경영(Management)과 선제적 현장 실행력을 의미합니다.
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-[#888888] pt-4">#E62408 · VALUE & PASSION</div>
                </div>

                <div className="sm:col-span-2 p-6 rounded-sm bg-white border border-[#E8E8E8]">
                  <h4 className="text-base font-semibold text-[#111111] mb-1.5">3D 입체 큐브 & HUMAN 워드마크</h4>
                  <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                    입체적인 3D 큐브 구조는 부동산 자산의 전 생애주기(Life Cycle)를 다각도에서 빈틈없이 통합 관리하는 토탈 솔루션을 표현하며, 볼드한 로열 블루 워드마크는 인간 중심의 지속 가능한 미래 가치를 완성합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HISTORY TIMELINE */}
      <section id="history" className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                HISTORY & MILESTONES
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                성장의 발자취
              </h2>
              <p className="text-sm sm:text-base text-[#6B6B6B] mt-3 font-light">
                2012년 설립 이래 대한민국 부동산 관리 시장의 혁신을 이끌어 온 주요 연혁입니다.
              </p>
            </ScrollReveal>
          </div>

          <div className="space-y-10 relative before:absolute before:inset-0 before:left-6 md:before:left-28 before:w-[1px] before:bg-[#D8D8D8]">
            {HISTORY_DATA.map((h, idx) => (
              <ScrollReveal key={h.year} direction="up" delay={idx * 0.06}>
                <div className="relative flex flex-col md:flex-row items-start gap-6 md:gap-10 pl-14 md:pl-0">
                  {/* Year Display on Left */}
                  <div className="md:w-28 shrink-0 md:text-right">
                    <span className="text-2xl sm:text-3xl font-semibold text-[#111111] font-display tracking-tight">
                      {h.year}
                    </span>
                  </div>

                  {/* Dot Node on Line */}
                  <div className="absolute left-[21px] md:left-[110px] top-2 w-3 h-3 rounded-full bg-white border-2 border-[#111111] z-10" />

                  {/* Items List on Right */}
                  <div className="flex-1 bg-white p-6 rounded-sm border border-[#E8E8E8] space-y-2.5">
                    {h.items.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-start gap-3 text-xs sm:text-sm">
                        {item.month && (
                          <span className="text-xs font-mono font-bold text-[#111111] shrink-0 mt-0.5">
                            {item.month}
                          </span>
                        )}
                        <span className={`leading-relaxed ${item.isKeyMilestone ? 'font-semibold text-[#111111]' : 'text-[#666666]'}`}>
                          {item.content}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ORGANIZATION CHART */}
      <section id="organization" className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                ORGANIZATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                전문 기술 인력 조직 체계
              </h2>
              <p className="text-sm sm:text-base text-[#6B6B6B] mt-3 font-light">
                각 사업 분야별 최고 전문가들이 유기적으로 협업하여 무결점 자산 관리를 실현합니다.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ORGANIZATION_CHART.map((org, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.06}>
                <div className="p-6 sm:p-7 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-4 h-4 text-[#111111]" />
                      <h3 className="text-base font-semibold text-[#111111]">
                        {org.department}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-xs text-[#666666]">
                      {org.teams.map((team, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-2 p-2 rounded-sm bg-white border border-[#EAEAEA]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                          <span>{team}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION & DIRECTIONS */}
      <section id="location" className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                LOCATION & DIRECTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                오시는 길
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Map Frame (7 cols) */}
            <div className="lg:col-span-7 rounded-sm overflow-hidden border border-[#E8E8E8] bg-slate-100 min-h-[380px] relative">
              <iframe
                title="밸류에셋코리아 본사 위치"
                src="https://maps.google.com/maps?q=Gangnam+Finance+Center+Seoul&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <a
                  href={COMPANY_CONFIG.naverMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-sm bg-white text-xs font-semibold text-[#111111] shadow hover:bg-[#111111] hover:text-white transition-colors flex items-center gap-1 uppercase tracking-wider font-display"
                >
                  <span>네이버 지도</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Transport Details (5 cols) */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-sm border border-[#E8E8E8] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-bold text-[#888888] font-display uppercase tracking-widest">HEADQUARTERS</div>
                  <h3 className="text-xl font-semibold text-[#111111] mt-1">
                    {COMPANY_CONFIG.companyName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] mt-1 leading-relaxed">
                    {COMPANY_CONFIG.address}
                  </p>
                </div>

                <div className="space-y-3 pt-2 text-xs text-[#666666]">
                  <div className="flex items-start gap-3">
                    <Train className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#111111]">지하철: </strong>
                      {COMPANY_CONFIG.subwayInfo}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Car className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#111111]">주차: </strong>
                      {COMPANY_CONFIG.parkingInfo}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#111111]">업무시간: </strong>
                      {COMPANY_CONFIG.officeHours}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#111111]">대표전화: </strong>
                      {COMPANY_CONFIG.telephone} (팩스: {COMPANY_CONFIG.fax})
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/contact')}
                className="w-full py-4 rounded-sm bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider font-display hover:bg-[#333333] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>방문 상담 및 문의 예약</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
};
