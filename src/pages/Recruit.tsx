/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  Award, 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Clock, 
  ChevronDown, 
  FileText, 
  Mail, 
  Send 
} from 'lucide-react';
import { RECRUIT_DATA, WELFARE_BENEFITS } from '../data/recruit';
import { COMPANY_CONFIG } from '../config/company';

import { PageHero } from '../components/PageHero';
import { ScrollReveal } from '../components/ScrollReveal';
import { CTASection } from '../components/CTASection';

export const RecruitPage: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  const [expandedJobId, setExpandedJobId] = useState<string | null>("fm-engineer-senior");
  const [applyJobTitle, setApplyJobTitle] = useState<string | null>(null);

  const toggleJob = (id: string) => {
    setExpandedJobId(expandedJobId === id ? null : id);
  };

  return (
    <div className="w-full">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="CAREERS AT VALUE ASSET"
        titleEn="Grow Together, Manage the Future."
        titleKo="자산의 미래를 함께 만들어갈 최고의 인재를 모십니다."
        description="밸류에셋코리아는 전문가의 가치를 존중하며, 구성원 모두가 업계 최고 수준의 대우와 지속적인 성장을 이룰 수 있도록 전폭적으로 지원합니다."
        breadcrumbs={[
          { label: "RECRUIT", href: "/recruit" },
          { label: "채용정보" }
        ]}
        onNavigate={onNavigate}
        bgImageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
      />

      {/* 2. Ideal Candidate & Culture */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                TALENT PHILOSOPHY
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                밸류에셋코리아가 찾는 인재상
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "원칙과 정직 (Integrity)",
                desc: "타협하지 않는 안전 원칙과 투명한 도덕성을 바탕으로 소유주와 동료에게 변함없는 신뢰를 주는 인재"
              },
              {
                num: "02",
                title: "기술적 전문성 (Professionalism)",
                desc: "자신의 분야에서 최고를 지향하며, 새로운 공법과 스마트 IT 기술을 끊임없이 학습하고 적용하는 인재"
              },
              {
                num: "03",
                title: "소통과 파트너십 (Collaboration)",
                desc: "입주사와 고객의 입장에서 능동적으로 문제를 해결하고, 팀원들과 열린 마음으로 협업하는 인재"
              }
            ].map((t, idx) => (
              <ScrollReveal key={t.num} direction="up" delay={idx * 0.08}>
                <div className="p-8 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] h-full flex flex-col justify-between hover:border-[#111111] transition-all">
                  <div>
                    <div className="text-lg font-mono font-bold text-[#111111] mb-4">
                      {t.num}
                    </div>
                    <h3 className="text-lg font-semibold text-[#111111] mb-2 tracking-tight">
                      {t.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed font-light">
                      {t.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Benefits & Welfare */}
      <section className="py-20 md:py-28 bg-[#F9F9F9] border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-14">
            <ScrollReveal direction="up" delay={0.1}>
              <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                WELFARE & BENEFITS
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                복리후생 및 지원 제도
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WELFARE_BENEFITS.map((w, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.08}>
                <div className="p-8 rounded-sm bg-white border border-[#E8E8E8] h-full space-y-4">
                  <h3 className="text-base font-semibold text-[#111111] pb-2 border-b border-[#E8E8E8] tracking-tight">
                    {w.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {w.items.map((it, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#6B6B6B]">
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

      {/* 4. Active Job Postings */}
      <section className="py-20 md:py-28 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <ScrollReveal direction="up" delay={0.1}>
                <div className="text-[11px] font-bold tracking-[0.3em] text-[#111111]/40 uppercase font-display mb-2">
                  OPEN POSITIONS
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111111]">
                  현재 진행 중인 채용 공고
                </h2>
              </ScrollReveal>
            </div>
            <div className="text-xs text-[#888888] font-display uppercase tracking-wider">
              Rolling Basis & Constant Search
            </div>
          </div>

          <div className="space-y-4">
            {RECRUIT_DATA.map((job) => {
              const isExpanded = expandedJobId === job.id;

              return (
                <ScrollReveal key={job.id} direction="up" delay={0.08}>
                  <div className="rounded-sm border border-[#E8E8E8] bg-white overflow-hidden transition-all hover:border-[#111111]">
                    {/* Header Clickable */}
                    <div
                      onClick={() => toggleJob(job.id)}
                      className="p-6 sm:p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider font-display bg-[#111111] text-white">
                            {job.department}
                          </span>
                          <span className="px-2 py-0.5 rounded-sm text-[10px] font-medium font-display uppercase tracking-wider bg-[#F2F2F2] text-[#555555]">
                            {job.careerType}
                          </span>
                          <span className="px-2 py-0.5 rounded-sm text-[10px] font-medium font-display uppercase tracking-wider bg-[#F2F2F2] text-[#555555]">
                            {job.employmentType}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold text-[#111111] tracking-tight">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-4 text-xs text-[#888888] mt-2">
                          <span className="flex items-center gap-1 font-display">
                            <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1 font-display">
                            <Clock className="w-3.5 h-3.5 text-[#111111]" />
                            마감일: {job.deadline}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setApplyJobTitle(job.title);
                          }}
                          className="px-4 py-2 rounded-sm bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider font-display hover:bg-[#333333] transition-colors"
                        >
                          Apply Now
                        </button>
                        <div className="w-8 h-8 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] flex items-center justify-center text-[#555555]">
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#111111]' : ''
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Accordion Content */}
                    {isExpanded && (
                      <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-[#E8E8E8] space-y-6 bg-[#FAFAFA]">
                        <div>
                          <h4 className="text-[11px] font-bold text-[#111111] uppercase tracking-[0.2em] font-display mb-2">
                            주요 업무 (Responsibilities)
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B6B6B]">
                            {job.responsibilities.map((r, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-2">
                                <span className="text-[#111111]">•</span>
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-[11px] font-bold text-[#111111] uppercase tracking-[0.2em] font-display mb-2">
                            자격 요건 (Qualifications)
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B6B6B]">
                            {job.qualifications.map((q, qIdx) => (
                              <li key={qIdx} className="flex items-start gap-2">
                                <span className="text-[#111111]">•</span>
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-[11px] font-bold text-[#111111] uppercase tracking-[0.2em] font-display mb-2">
                            우대 사항 (Preferred)
                          </h4>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B6B6B]">
                            {job.preferred.map((p, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-[#111111]">•</span>
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-[#E8E8E8] flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="text-xs text-[#888888]">
                            이메일 접수: <strong className="text-[#111111]">{COMPANY_CONFIG.email}</strong> (자유양식 이력서 및 경력기술서)
                          </div>
                          <button
                            onClick={() => setApplyJobTitle(job.title)}
                            className="px-6 py-2.5 rounded-sm bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider font-display hover:bg-[#333333] transition-colors"
                          >
                            온라인 입사지원서 제출
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Application Modal */}
      {applyJobTitle && (
        <ApplyModal jobTitle={applyJobTitle} onClose={() => setApplyJobTitle(null)} />
      )}

      {/* 5. Pre-footer CTA */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
};

const ApplyModal: React.FC<{ jobTitle: string; onClose: () => void }> = ({ jobTitle, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [resumeLink, setResumeLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">지원서가 접수되었습니다.</h3>
            <p className="text-xs text-gray-600">
              서류 전형 결과는 기재해주신 이메일 및 유선으로 7영업일 이내에 안내드립니다.
            </p>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-900 text-white text-xs font-semibold"
            >
              닫기
            </button>
          </div>
        ) : (
          <>
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase">ONLINE APPLICATION</div>
              <h3 className="text-xl font-bold text-gray-900 mt-1">{jobTitle}</h3>
              <p className="text-xs text-gray-500 mt-1">간편 입사지원을 위해 기본 정보를 입력해 주세요.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">성명 *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">연락처 *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="010-1234-5678"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">이메일 *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  이력서 / 포트폴리오 링크 (Google Drive, Notion 등)
                </label>
                <input
                  type="url"
                  value={resumeLink}
                  onChange={e => setResumeLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:border-black focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-black text-white text-xs font-bold hover:bg-blue-600 transition-colors flex items-center gap-1"
                >
                  <span>지원서 제출</span>
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
