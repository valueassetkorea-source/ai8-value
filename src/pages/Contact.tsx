/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Printer, 
  Building2, 
  CheckCircle2, 
  HelpCircle, 
  ArrowUpRight 
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ContactForm } from '../components/ContactForm';

export const ContactPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="CONTACT US & PROPOSAL"
        titleEn="Get in Touch with Experts"
        titleKo="전문 컨설턴트와의 1:1 맞춤 상담"
        description="시설관리(FM), 임대수지(PM), 자산운용(AM) 제안요청 및 스마트 관제 도입 상담을 환영합니다. 접수 후 24시간 이내에 담당자가 직접 연락드립니다."
        breadcrumbs={[
          { label: "CONTACT", href: "/contact" },
          { label: "문의 및 상담" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop"
      />

      {/* 2. Direct Channels & Form Section */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Direct Information (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <ScrollReveal direction="left" delay={0.1}>
                <div className="space-y-3">
                  <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display">
                    DIRECT CHANNELS
                  </div>
                  <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[#111111]">
                    빠르고 정확한 상담을 약속합니다.
                  </h2>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed font-light">
                    자산의 규모와 유형에 관계없이 현장 분석부터 제안서 제출까지 전담 매니저가 성심성의껏 안내해 드립니다.
                  </p>
                </div>
              </ScrollReveal>

              {/* Contact Information Cards */}
              <ScrollReveal direction="left" delay={0.2}>
                <div className="space-y-4">
                  {/* Phone */}
                  <a
                    href={`tel:${COMPANY_CONFIG.telephone}`}
                    className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] hover:border-[#111111] transition-all flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-sm bg-white border border-[#E8E8E8] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#888888] uppercase tracking-wider font-display">
                        REPRESENTATIVE PHONE
                      </div>
                      <div className="text-lg font-semibold text-[#111111] mt-0.5 font-display">
                        {COMPANY_CONFIG.telephone}
                      </div>
                      <div className="text-xs text-[#6B6B6B] mt-0.5">
                        평일 09:00 ~ 18:00 (점심시간 12:00 ~ 13:00)
                      </div>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] hover:border-[#111111] transition-all flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-sm bg-white border border-[#E8E8E8] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#888888] uppercase tracking-wider font-display">
                        OFFICIAL EMAIL
                      </div>
                      <div className="text-base font-semibold text-[#111111] mt-0.5 font-display">
                        {COMPANY_CONFIG.email}
                      </div>
                      <div className="text-xs text-[#6B6B6B] mt-0.5">
                        입찰 제안요청서(RFP) 및 견적 문의 접수
                      </div>
                    </div>
                  </a>

                  {/* Address */}
                  <div className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] flex items-start gap-4">
                    <div className="w-10 h-10 rounded-sm bg-white border border-[#E8E8E8] flex items-center justify-center text-[#111111]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#888888] uppercase tracking-wider font-display">
                        HEAD OFFICE
                      </div>
                      <div className="text-sm font-semibold text-[#111111] mt-0.5">
                        {COMPANY_CONFIG.address}
                      </div>
                      <div className="text-xs text-[#6B6B6B] mt-1">
                        {COMPANY_CONFIG.subwayInfo}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Department Contact Matrix */}
              <ScrollReveal direction="left" delay={0.3}>
                <div className="p-6 rounded-sm bg-[#111111] text-white space-y-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 font-display">
                    DEPARTMENT HOTLINES
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
                      <span className="text-[#AAAAAA]">신규 수주 및 사업 제안</span>
                      <strong className="text-white font-mono">02-588-7201</strong>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
                      <span className="text-[#AAAAAA]">FM 기술 및 안전 진단</span>
                      <strong className="text-white font-mono">02-588-7202</strong>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
                      <span className="text-[#AAAAAA]">PM 임대차 및 자산운용</span>
                      <strong className="text-white font-mono">02-588-7203</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#AAAAAA]">채용 및 경영지원</span>
                      <strong className="text-white font-mono">02-588-7200</strong>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Contact Form (7 cols) */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="right" delay={0.2}>
                <div className="mb-6">
                  <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display">
                    ONLINE INQUIRY & RFP
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-[#111111] mt-1">
                    온라인 상담 신청서 작성
                  </h3>
                  <p className="text-xs text-[#888888] mt-1">
                    * 표시는 필수 입력 항목입니다.
                  </p>
                </div>
                <ContactForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Map View */}
      <section className="py-16 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-sm overflow-hidden border border-[#E8E8E8] bg-slate-100 h-96 relative">
            <iframe
              title="밸류에셋코리아 본사 지도"
              src="https://maps.google.com/maps?q=Gangnam+Finance+Center+Seoul&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
