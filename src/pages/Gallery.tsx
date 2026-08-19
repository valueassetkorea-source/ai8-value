/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';
import { Camera, Sparkles, Building, Layers, Eye } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  desc: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "중앙 방재 및 AI BEMS 통합 관제실 운영",
    category: "AI 스마트 관제",
    location: "강남 GFC 프라임 타워",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop",
    desc: "24시간 365일 실시간 센서 데이터 모니터링 및 비상 대응 시스템"
  },
  {
    id: "g-2",
    title: "고압 특고압 수배전반 정기 무정전 점검",
    category: "전기안전관리",
    location: "을지로 센트럼 플라자",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?q=80&w=1000&auto=format&fit=crop",
    desc: "열화상 적외선 진단 장비를 이용한 변압기 및 부스바 발열 이상 사전 검출"
  },
  {
    id: "g-3",
    title: "대형 칠러 및 HVAC 공조 냉난방 설비 정비",
    category: "기계설비 예방정비",
    location: "판교 AI 혁신 복합단지",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000&auto=format&fit=crop",
    desc: "여름철 냉방 가동 전 칠러 튜브 세척 및 냉각탑 약품 수처리"
  },
  {
    id: "g-4",
    title: "프라임 로비 안내 의전 및 스피드게이트 출입통제",
    category: "보안·의전",
    location: "여의도 국제금융 파크",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1000&auto=format&fit=crop",
    desc: "정규 CS 교육을 이수한 보안 요원의 품격 있는 고객 맞이 및 출입 관리"
  },
  {
    id: "g-5",
    title: "이탈리아산 천연 대리석 다이아몬드 연마 광택",
    category: "특수 미화",
    location: "한남 더 헤리티지",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
    desc: "화학 코팅제가 아닌 순수 크리스탈 연마 기법으로 고유 석재 광택 복원"
  },
  {
    id: "g-6",
    title: "음성 용산 복합물류센터 전층 램프 및 상·저온 도크 관제",
    category: "물류 설비 관리",
    location: "음성 용산 복합물류센터",
    image: "/images/eumseong-logistics.png",
    desc: "전층 대형 트레일러 직통 램프웨이 교통 관제 및 40여 개 동시 접안 도크 레벨러 점검"
  },
  {
    id: "g-7",
    title: "초저온 복합 물류센터 램프 및 냉동 공조 설비 유지보수",
    category: "물류 설비 관리",
    location: "인천 스카이 복합물류센터",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1000&auto=format&fit=crop",
    desc: "영하 25도 냉동기 콤프레셔 정밀 진단 및 비상 전력 이중화 제어반 점검"
  }
];

export const GalleryPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = ['ALL', 'AI 스마트 관제', '전기안전관리', '기계설비 예방정비', '보안·의전', '특수 미화', '물류 설비 관리'];

  const filtered = selectedCategory === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full">
      <PageHero
        eyebrow="OPERATIONS GALLERY"
        titleEn="Operations & Field Gallery"
        titleKo="현장에서 완성되는 철저한 관리 품질"
        description="밸류에셋코리아 전문 엔지니어와 운영팀의 생생한 관리 현장과 최첨단 장비 운용 모습을 공개합니다."
        breadcrumbs={[
          { label: "COMPANY", href: "/about" },
          { label: "갤러리" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-sm text-[11px] font-bold font-display uppercase tracking-widest transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F9F9F9] border border-[#E8E8E8] text-[#666666] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(item => (
              <ScrollReveal key={item.id} direction="up" delay={0.1}>
                <div
                  onClick={() => setActiveImage(item)}
                  className="group cursor-pointer rounded-sm border border-[#E8E8E8] overflow-hidden bg-white hover:border-[#111111] transition-all flex flex-col h-full"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#EEEEEE]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale contrast-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop";
                      }}
                    />
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-sm bg-[#111111] text-white text-[10px] font-bold font-display uppercase tracking-wider">
                      {item.category}
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="p-3 rounded-sm bg-white text-black shadow-lg">
                        <Eye className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] text-[#111111] font-display uppercase tracking-wider font-semibold mb-1">
                        {item.location}
                      </div>
                      <h3 className="text-base font-semibold text-[#111111] mb-2 leading-snug tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#6B6B6B] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-white max-w-3xl w-full rounded-sm border border-[#E8E8E8] overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-video bg-black">
              <img
                src={activeImage.image}
                alt={activeImage.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm bg-[#111111] text-white font-display uppercase tracking-wider">
                  {activeImage.category}
                </span>
                <span className="text-xs text-[#888888] font-display">{activeImage.location}</span>
              </div>
              <h3 className="text-xl font-semibold text-[#111111] tracking-tight">{activeImage.title}</h3>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">{activeImage.desc}</p>
              <div className="pt-4 text-right">
                <button
                  onClick={() => setActiveImage(null)}
                  className="px-5 py-2.5 rounded-sm bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider font-display hover:bg-[#333333]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CTASection onNavigate={onNavigate} />
    </div>
  );
};
