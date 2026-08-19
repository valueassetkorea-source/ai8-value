/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMPANY_CONFIG } from '../config/company';
import { ArrowUpRight, MapPin, Phone, Mail, FileText, ChevronRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="bg-[#111111] text-white pt-20 pb-12 border-t border-[#222222]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main Grid: 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-[#222222]">
          {/* Column 1: Company Profile (4 cols on desktop) */}
          <div className="lg:col-span-4 space-y-6">
            <button 
              onClick={() => onNavigate('/')}
              className="text-left group focus:outline-none block"
            >
              <BrandLogo variant="full" theme="dark" symbolSize={38} />
            </button>

            <p className="text-xs sm:text-sm text-[#888888] leading-relaxed max-w-sm font-light">
              {COMPANY_CONFIG.subSlogan} 선제적 기술력과 풍부한 노하우로 자산의 수명 연장과 최고의 투자 수익을 보장합니다.
            </p>

            <div className="space-y-2 text-xs text-[#777777] pt-2 font-mono">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-white/60 shrink-0 mt-0.5" />
                <span className="font-sans text-[#999999]">{COMPANY_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>TEL: {COMPANY_CONFIG.telephone} / FAX: {COMPANY_CONFIG.fax}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>EMAIL: {COMPANY_CONFIG.email}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_CONFIG.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-sm text-[11px] font-medium tracking-wider uppercase bg-[#1F1F1F] text-[#CCCCCC] hover:text-white hover:bg-[#2F2F2F] transition-colors border border-[#333333] flex items-center gap-1 font-display"
              >
                <span>네이버 지도</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={COMPANY_CONFIG.googleMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-sm text-[11px] font-medium tracking-wider uppercase bg-[#1F1F1F] text-[#CCCCCC] hover:text-white hover:bg-[#2F2F2F] transition-colors border border-[#333333] flex items-center gap-1 font-display"
              >
                <span>구글 맵</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Column 2: COMPANY (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 font-display border-b border-[#222222] pb-2">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-xs text-[#888888]">
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-white transition-colors">
                  회사소개
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#ceo')} className="hover:text-white transition-colors">
                  CEO Message
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#vision')} className="hover:text-white transition-colors">
                  Vision & Values
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#history')} className="hover:text-white transition-colors">
                  History (연혁)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#organization')} className="hover:text-white transition-colors">
                  조직구성
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about#location')} className="hover:text-white transition-colors">
                  오시는 길
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/gallery')} className="hover:text-white transition-colors">
                  운영 갤러리
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: BUSINESS (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 font-display border-b border-[#222222] pb-2">
              BUSINESS
            </h3>
            <ul className="space-y-2.5 text-xs text-[#888888]">
              <li>
                <button onClick={() => onNavigate('/services/fm')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>Facility Management (시설관리)</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/pm')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>Property Management (임대관리)</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/am')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>Asset Management (자산운용)</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/security')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>보안·경비 솔루션</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/cleaning')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>미화·환경위생 관리</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/consulting')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>부동산 전문 컨설팅</span>
                  <ChevronRight className="w-3 h-3 text-[#555555]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/services/ai')} className="hover:text-white transition-colors flex items-center justify-between w-full">
                  <span>AI & Smart Building</span>
                  <span className="text-[9px] px-1.5 py-0.5 bg-blue-900/60 rounded-sm text-blue-300 font-mono">NEW</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: PORTFOLIO & RECRUIT (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 font-display border-b border-[#222222] pb-2">
                PORTFOLIO & CAREERS
              </h3>
              <ul className="space-y-2.5 text-xs text-[#888888]">
                <li>
                  <button onClick={() => onNavigate('/portfolio')} className="hover:text-white transition-colors">
                    전체 수행 실적
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('/portfolio?cat=OFFICE')} className="hover:text-white transition-colors">
                    오피스 빌딩 포트폴리오
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('/portfolio?cat=LOGISTICS')} className="hover:text-white transition-colors">
                    물류센터 포트폴리오
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('/recruit')} className="hover:text-white transition-colors flex items-center gap-1.5 text-white font-semibold">
                    <span>인재채용 (RECRUIT)</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('/contact')} className="hover:text-white transition-colors">
                    통합 문의 및 제안요청
                  </button>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-sm bg-[#1A1A1A] border border-[#2A2A2A] space-y-2">
              <div className="text-xs font-bold text-white">신규 사업 수주 및 상담</div>
              <div className="text-xs text-[#888888]">
                부동산 종합 관리 및 Smart FM 도입 무료 컨설팅을 신청하세요.
              </div>
              <button
                onClick={() => onNavigate('/contact')}
                className="w-full mt-2 py-2.5 rounded-sm bg-white text-[#111111] text-xs font-semibold hover:bg-[#E8E8E8] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>제안서 요청하기</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#666666]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono">
            <span>사업자등록번호: {COMPANY_CONFIG.businessNumber}</span>
            <span>대표이사: {COMPANY_CONFIG.ceo}</span>
            <button
              onClick={() => onNavigate('/privacy')}
              className="text-[#999999] hover:text-white font-medium underline underline-offset-4"
            >
              PRIVACY POLICY
            </button>
            <button
              onClick={() => onNavigate('/terms')}
              className="text-[#999999] hover:text-white font-medium"
            >
              TERMS
            </button>
          </div>

          <div>
            <p className="font-display text-[#666666] uppercase tracking-widest text-[10px]">
              {COMPANY_CONFIG.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
