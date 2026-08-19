/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowRight, Building, Layers, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types';

import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { CTASection } from '../components/CTASection';

interface PortfolioProps {
  initialCategory?: ProjectCategory;
  onNavigate: (path: string) => void;
}

export const PortfolioPage: React.FC<PortfolioProps> = ({ initialCategory = 'ALL', onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceType, setSelectedServiceType] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: { label: string; value: ProjectCategory }[] = [
    { label: "전체 (ALL)", value: "ALL" },
    { label: "오피스 (OFFICE)", value: "OFFICE" },
    { label: "상업시설 (COMMERCIAL)", value: "COMMERCIAL" },
    { label: "물류센터 (LOGISTICS)", value: "LOGISTICS" },
    { label: "고급주거 (RESIDENTIAL)", value: "RESIDENTIAL" },
    { label: "복합단지 (MIXED-USE)", value: "MIXED-USE" }
  ];

  const serviceTypeFilters = ['ALL', 'FM', 'PM', 'AM', 'Integrated', 'Smart FM'];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchCategory = selectedCategory === 'ALL' || project.category === selectedCategory;
      const matchService = selectedServiceType === 'ALL' || project.serviceType === selectedServiceType;
      const matchSearch = searchQuery.trim() === '' || 
        project.titleKo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.managementScope.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchService && matchSearch;
    });
  }, [selectedCategory, selectedServiceType, searchQuery]);

  return (
    <div className="w-full">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="PROVEN TRACK RECORD"
        titleEn="Track Record & Portfolio"
        titleKo="신뢰와 실력으로 입증된 관리 실적"
        description="대한민국 핵심 랜드마크 오피스, 초대형 물류센터, 프라임 복합몰 등 58개 이상 자산의 성공적인 수탁 및 가치 제고 실적을 확인하세요."
        breadcrumbs={[
          { label: "PORTFOLIO", href: "/portfolio" },
          { label: "수행실적" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
      />

      {/* 2. Portfolio Filter and Search Bar */}
      <section className="py-8 bg-white border-b border-[#E8E8E8] sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3.5 py-1.5 rounded-sm text-[11px] font-bold font-display uppercase tracking-widest transition-all shrink-0 ${
                    selectedCategory === cat.value
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F9F9F9] border border-[#E8E8E8] text-[#666666] hover:text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input Box */}
            <div className="relative w-full lg:w-72 shrink-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="건물명, 위치, 관리범위 검색..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-sm border border-[#E8E8E8] bg-white focus:border-[#111111] focus:ring-1 focus:ring-[#111111] focus:outline-none transition-colors"
              />
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2 text-[11px] text-[#888888] hover:text-[#111111] font-display uppercase tracking-wider"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Sub Service Type Filters */}
          <div className="flex items-center gap-2 text-xs text-[#666666] pt-1">
            <span className="font-semibold text-[#111111] text-[11px] font-display uppercase tracking-wider">TYPE:</span>
            <div className="flex flex-wrap gap-1.5">
              {serviceTypeFilters.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedServiceType(st)}
                  className={`px-2.5 py-1 rounded-sm text-[11px] font-mono font-medium transition-colors ${
                    selectedServiceType === st
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Portfolio Projects Grid */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-24 space-y-4">
              <Building className="w-12 h-12 text-[#CCCCCC] mx-auto" />
              <div className="text-lg font-bold text-[#111111]">검색 결과가 없습니다.</div>
              <p className="text-xs text-[#777777]">
                선택하신 카테고리 또는 검색어에 해당하는 프로젝트가 없습니다.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSelectedServiceType('ALL');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-[#111111] text-white text-xs font-semibold"
              >
                전체 필터 초기화
              </button>
            </div>
          ) : (
            <>
              <div className="text-xs text-[#777777] mb-8 font-medium">
                총 <strong className="text-[#111111] font-bold">{filteredProjects.length}</strong>개의 실적이 검색되었습니다.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={(p) => setSelectedProject(p)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. Pre-footer CTA */}
      <CTASection onNavigate={onNavigate} />

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateToContact={() => onNavigate('/contact')}
      />
    </div>
  );
};
