/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowUpRight, 
  PhoneCall, 
  Shield, 
  Sparkles, 
  Layers, 
  Wrench, 
  TrendingUp, 
  ShieldCheck, 
  Sparkle, 
  Compass, 
  Cpu
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {
      name: "COMPANY",
      nameKo: "회사소개",
      path: "/about",
      dropdown: [
        { titleKo: "회사소개", titleEn: "About Company", path: "/about", desc: "밸류에셋코리아의 비전 및 핵심 역량" },
        { titleKo: "CEO Message", titleEn: "CEO Greeting", path: "/about#ceo", desc: "대표이사 인사말과 경영 철학" },
        { titleKo: "Vision & Value", titleEn: "Core Value", path: "/about#vision", desc: "4대 핵심 가치와 미래 비전" },
        { titleKo: "History", titleEn: "Milestones", path: "/about#history", desc: "2012년부터 이어온 성장의 발자취" },
        { titleKo: "Organization", titleEn: "Organization Chart", path: "/about#organization", desc: "분야별 전문 기술 인력 조직도" },
        { titleKo: "오시는 길", titleEn: "Location & Map", path: "/about#location", desc: "본사 위치 및 대중교통 안내" },
        { titleKo: "갤러리", titleEn: "Operations Gallery", path: "/gallery", desc: "생생한 현장 운영 및 관리 현황" }
      ]
    },
    {
      name: "BUSINESS",
      nameKo: "사업분야",
      path: "/services",
      dropdown: [
        { titleKo: "Facility Management", titleEn: "시설관리(FM)", path: "/services/fm", desc: "기계·전기·소방 안전 및 예방정비", icon: Wrench },
        { titleKo: "Property Management", titleEn: "임대·재무관리(PM)", path: "/services/pm", desc: "테넌트 유치, 공실 해소 및 수지관리", icon: Layers },
        { titleKo: "Asset Management", titleEn: "자산운용(AM)", path: "/services/am", desc: "Value-Add 리모델링 & 엑시트 자문", icon: TrendingUp },
        { titleKo: "보안·경비", titleEn: "Security & Guard", path: "/services/security", desc: "의전 로비 안내 및 24시간 철통 보안", icon: ShieldCheck },
        { titleKo: "미화·환경관리", titleEn: "Environmental Care", path: "/services/cleaning", desc: "특수 대리석 연마 및 친환경 케어", icon: Sparkles },
        { titleKo: "FM·부동산 컨설팅", titleEn: "Consulting", path: "/services/consulting", desc: "준공 전 인수 및 관리비 절감 진단", icon: Compass },
        { titleKo: "AI & Smart Building", titleEn: "AI Smart FM", path: "/services/ai", desc: "설비 예지 보전 & LLM 보고서 자동화", icon: Cpu, isNew: true }
      ]
    },
    {
      name: "PORTFOLIO",
      nameKo: "수행실적",
      path: "/portfolio",
      dropdown: [
        { titleKo: "전체 실적", titleEn: "All Portfolio", path: "/portfolio", desc: "58개 자산, 125만㎡ 관리 실적" },
        { titleKo: "Office", titleEn: "오피스 자산", path: "/portfolio?cat=OFFICE", desc: "강남/도심/여의도 프라임 오피스" },
        { titleKo: "Commercial", titleEn: "상업시설", path: "/portfolio?cat=COMMERCIAL", desc: "대형 쇼핑몰 및 복합 리테일" },
        { titleKo: "Logistics", titleEn: "물류 자산", path: "/portfolio?cat=LOGISTICS", desc: "수도권 메가 허브 및 저온 물류센터" },
        { titleKo: "Residential", titleEn: "고급 주거", path: "/portfolio?cat=RESIDENTIAL", desc: "하이엔드 레지던스 컨시어지" },
        { titleKo: "Mixed-use", titleEn: "복합단지", path: "/portfolio?cat=MIXED-USE", desc: "테크 밸리 및 R&D 혁신 단지" }
      ]
    },
    {
      name: "RECRUIT",
      nameKo: "인재채용",
      path: "/recruit"
    },
    {
      name: "CONTACT",
      nameKo: "문의하기",
      path: "/contact"
    }
  ];

  const handleNavClick = (href: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_4px_rgba(0,0,0,0.04)] border-b border-[#E8E8E8] py-4'
            : 'bg-white/80 backdrop-blur-sm border-b border-[#E8E8E8]/60 py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo & Company Name */}
          <button
            id="header-logo-btn"
            onClick={() => handleNavClick('/')}
            className="flex items-center text-left group focus:outline-none py-1"
          >
            <BrandLogo variant="full" theme="light" symbolSize={36} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((item) => {
              const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
              const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);

              return (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => hasDropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick(item.path)}
                    className={`flex items-center gap-1.5 text-[13px] font-semibold tracking-widest uppercase transition-all font-display ${
                      isActive ? 'text-[#111111] border-b-2 border-[#111111] pb-0.5' : 'text-[#444444] hover:text-[#111111] hover:opacity-70'
                    }`}
                  >
                    <span>{item.name}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#888888] transition-transform duration-200 ${
                          activeDropdown === item.name ? 'rotate-180 text-[#111111]' : ''
                        }`}
                      />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className={`absolute top-full -left-4 mt-2 bg-white rounded-sm shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-[#E8E8E8] p-3 z-50 ${
                            item.name === 'BUSINESS' ? 'w-[420px] grid grid-cols-1 gap-1' : 'w-[260px] flex flex-col gap-1'
                          }`}
                        >
                          {item.dropdown?.map((subItem) => (
                            <button
                              key={subItem.titleKo}
                              onClick={() => handleNavClick(subItem.path)}
                              className="text-left px-3.5 py-2.5 rounded-sm hover:bg-[#F9F9F9] transition-colors group flex items-center justify-between gap-2"
                            >
                              <div className="flex items-start gap-2.5">
                                {subItem.icon && (
                                  <div className="w-7 h-7 rounded-sm bg-[#F4F4F5] text-[#333333] group-hover:bg-[#111111] group-hover:text-white transition-colors flex items-center justify-center shrink-0 mt-0.5">
                                    <subItem.icon className="w-3.5 h-3.5" />
                                  </div>
                                )}
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[13px] font-semibold text-[#111111] group-hover:text-[#2563EB] transition-colors">
                                      {subItem.titleKo}
                                    </span>
                                    {subItem.isNew && (
                                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-blue-50 text-blue-600 border border-blue-200">
                                        AI
                                      </span>
                                    )}
                                  </div>
                                  {subItem.desc && (
                                    <p className="text-[11px] text-[#777777] line-clamp-1 mt-0.5">
                                      {subItem.desc}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#C4C4C4] group-hover:text-[#111111] opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY_CONFIG.telephone}`}
              className="text-xs font-semibold text-[#555555] hover:text-[#111111] px-2 py-1 transition-colors flex items-center gap-1.5 font-mono"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#111111]" />
              <span>{COMPANY_CONFIG.telephone}</span>
            </a>
            <button
              id="header-quote-btn"
              onClick={() => handleNavClick('/contact')}
              className="px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#111111] text-white rounded-sm hover:bg-black transition-all flex items-center gap-2"
            >
              <span>사업제안 문의</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#111111] hover:bg-[#F4F4F4] transition-colors focus:outline-none"
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileDrawer
            navLinks={navLinks}
            currentPath={currentPath}
            onNavigate={handleNavClick}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

interface MobileDrawerProps {
  navLinks: any[];
  currentPath: string;
  onNavigate: (path: string) => void;
  onClose: () => void;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({
  navLinks,
  currentPath,
  onNavigate,
  onClose
}) => {
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>("BUSINESS");

  const toggleAccordion = (name: string) => {
    setExpandedAccordion(expandedAccordion === name ? null : name);
  };

  return (
    <div className="fixed inset-0 z-40 lg:hidden flex flex-col">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* Slide Content */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="relative ml-auto w-full max-w-sm h-full bg-white flex flex-col shadow-2xl z-50 overflow-y-auto"
      >
        <div className="p-6 border-b border-[#E8E8E8] flex items-center justify-between">
          <BrandLogo variant="full" theme="light" symbolSize={28} />
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[#555555] hover:bg-[#F4F4F4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links list with accordions */}
        <div className="flex-1 p-6 space-y-3">
          {navLinks.map((item) => {
            const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
            const isExpanded = expandedAccordion === item.name;

            return (
              <div key={item.name} className="border-b border-[#F0F0F0] pb-3 last:border-b-0">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => {
                      if (!hasDropdown) {
                        onNavigate(item.path);
                      } else {
                        toggleAccordion(item.name);
                      }
                    }}
                    className="text-left py-2 text-base font-bold text-[#111111] flex items-center gap-2"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-[#888888] font-normal">({item.nameKo})</span>
                  </button>
                  {hasDropdown && (
                    <button
                      onClick={() => toggleAccordion(item.name)}
                      className="p-2 text-[#777777] hover:text-[#111111]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasDropdown && isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pl-3 mt-1 space-y-1.5 border-l-2 border-[#E8E8E8]"
                  >
                    {item.dropdown.map((sub: any) => (
                      <button
                        key={sub.titleKo}
                        onClick={() => onNavigate(sub.path)}
                        className="w-full text-left py-1.5 px-2 text-xs font-medium text-[#555555] hover:text-[#2563EB] hover:bg-[#F8F9FA] rounded transition-colors flex items-center justify-between"
                      >
                        <span>{sub.titleKo}</span>
                        {sub.isNew && (
                          <span className="text-[9px] px-1 py-0.2 bg-blue-50 text-blue-600 rounded">AI</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Drawer Bottom Quick Action */}
        <div className="p-6 bg-[#F8F9FA] border-t border-[#E8E8E8] space-y-3">
          <a
            href={`tel:${COMPANY_CONFIG.telephone}`}
            className="w-full py-3 rounded-lg border border-[#E0E0E0] bg-white text-xs font-semibold text-[#111111] flex items-center justify-center gap-2 shadow-sm"
          >
            <PhoneCall className="w-4 h-4 text-[#2563EB]" />
            <span>전화 상담 ({COMPANY_CONFIG.telephone})</span>
          </a>
          <button
            onClick={() => onNavigate('/contact')}
            className="w-full py-3 rounded-lg bg-[#111111] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-1.5 shadow"
          >
            <span>온라인 사업문의 / 제안요청</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
