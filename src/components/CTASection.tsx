/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, Phone, Mail, FileSpreadsheet, Building2 } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { ScrollReveal } from './ScrollReveal';

interface CTASectionProps {
  onNavigate: (href: string) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden border-t border-[#222222]">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-[11px] font-bold tracking-[0.3em] text-white/40 uppercase font-display mb-4">
              04 — CONTACT & PROPOSAL
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-white font-display leading-[1.15] mb-5">
              관리 · 컨설팅 · 신규수주 문의
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-sm sm:text-base text-[#888888] leading-relaxed mb-10 font-light max-w-2xl">
              부동산 자산의 효율적 운영, 공실 해소, 선제적 시설 관리 및 스마트 FM 도입에 관한 맞춤형 제안서를 신속하게 제공해 드립니다.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Button 1: 사업문의 */}
              <button
                onClick={() => onNavigate('/contact')}
                className="p-6 rounded-sm bg-white text-[#111111] hover:bg-[#F0F0F0] transition-all text-left group flex flex-col justify-between h-36"
              >
                <div className="flex items-center justify-between">
                  <Building2 className="w-5 h-5 text-[#111111]" />
                  <ArrowUpRight className="w-4 h-4 text-[#888888] group-hover:text-[#111111] transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">사업문의</div>
                  <div className="text-[11px] text-[#666666]">FM · PM · AM 신규 수탁</div>
                </div>
              </button>

              {/* Button 2: 제안요청 (RFP) */}
              <button
                onClick={() => onNavigate('/contact')}
                className="p-6 rounded-sm bg-[#1A1A1A] border border-[#2A2A2A] hover:border-white text-white transition-all text-left group flex flex-col justify-between h-36"
              >
                <div className="flex items-center justify-between">
                  <FileSpreadsheet className="w-5 h-5 text-white/80" />
                  <ArrowUpRight className="w-4 h-4 text-[#888888] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">제안요청 (RFP)</div>
                  <div className="text-[11px] text-[#888888]">견적서 및 소개서 요청</div>
                </div>
              </button>

              {/* Button 3: 전화문의 */}
              <a
                href={`tel:${COMPANY_CONFIG.telephone}`}
                className="p-6 rounded-sm bg-[#1A1A1A] border border-[#2A2A2A] hover:border-white text-white transition-all text-left group flex flex-col justify-between h-36 font-mono"
              >
                <div className="flex items-center justify-between">
                  <Phone className="w-5 h-5 text-white/80" />
                  <ArrowUpRight className="w-4 h-4 text-[#888888] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight font-sans">전화상담</div>
                  <div className="text-[11px] text-[#888888]">{COMPANY_CONFIG.telephone}</div>
                </div>
              </a>

              {/* Button 4: 이메일문의 */}
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="p-6 rounded-sm bg-[#1A1A1A] border border-[#2A2A2A] hover:border-white text-white transition-all text-left group flex flex-col justify-between h-36"
              >
                <div className="flex items-center justify-between">
                  <Mail className="w-5 h-5 text-white/80" />
                  <ArrowUpRight className="w-4 h-4 text-[#888888] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">이메일문의</div>
                  <div className="text-[11px] text-[#888888] truncate font-mono">{COMPANY_CONFIG.email}</div>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
