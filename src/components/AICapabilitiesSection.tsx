/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Sparkles, 
  FileText, 
  Activity, 
  Camera, 
  MessageSquareText, 
  Zap, 
  Building2, 
  Check, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const AICapabilitiesSection: React.FC<{ onNavigate: (href: string) => void }> = ({ onNavigate }) => {
  const [selectedDemo, setSelectedDemo] = useState(0);

  const aiFeatures = [
    {
      id: "report",
      icon: FileText,
      title: "LLM 월간 운영 보고서 자동 생성",
      desc: "수천 건의 설비 점검 일지와 계측기 수치, 보수 이력을 AI가 종합 분석하여 소유주용 고품질 월간 보고서를 1분 만에 생성합니다.",
      metrics: "보고서 작성 시간 85% 단축",
      previewData: {
        title: "2026년 3월 정기 FM 운영 및 설비 진단 리포트",
        summary: "공조 칠러 2호기 예방정비 완료 및 BEMS 피크 제어로 전년 동월 대비 전력 소비량 14.8% 절감 달성. 누적 무사고 일수 1,420일 유지 중.",
        status: "정상 가동 (Optimal)",
        efficiency: "+14.8% 절감"
      }
    },
    {
      id: "vision",
      icon: Camera,
      title: "현장 사진 기반 하자·균열 AI 자동 인식",
      desc: "순찰 기사가 스마트폰으로 촬영한 기계실 계측기, 외벽 크랙, 누수 징후를 컴퓨터 비전 모델이 실시간으로 판독하여 등급을 부여합니다.",
      metrics: "위험 감지 정확도 99.2%",
      previewData: {
        title: "실시간 비전 AI 크랙 & 게이지 인식 진단",
        summary: "지하 3층 펌프실 게이지 압력 0.42MPa 정상 범위 확인. 배관 미세 결로 감지 -> 1단계 예방 조치 티켓 자동 발송.",
        status: "경미 이상 감지 (Warning Level 1)",
        efficiency: "즉시 티켓 생성"
      }
    },
    {
      id: "energy",
      icon: Zap,
      title: "기상 예측 연동 스마트 BEMS 에너지 최적화",
      desc: "외기 온습도, 일사량, 테넌트 퇴근 시간 패턴을 학습한 AI가 냉온수기 및 공조팬 속도를 자동 미세 제어하여 전력 피크를 억제합니다.",
      metrics: "연간 공용부 전력비 18% 절감",
      previewData: {
        title: "내일 14:00 전력 피크 예측 및 사전 쿨링 스케줄링",
        summary: "내일 최고기온 31도 예측. 오전 10시부터 심야 축열 냉열 우선 방출 및 14시~16시 전력 피크 컷 사전 가동 설정 완료.",
        status: "AI 자동 최적화 (Active)",
        efficiency: "피크 전력 -220kW 컷"
      }
    },
    {
      id: "voc",
      icon: MessageSquareText,
      title: "입주사 불편 VOC 자연어 분석 & 30분 긴급대응",
      desc: "모바일 헬프데스크로 접수된 입주사 민원의 감정과 긴급도를 NLP가 실시간 분류하여 가장 가까운 현장 기술자에게 자동 배차합니다.",
      metrics: "민원 처리 완료 시간 62% 단축",
      previewData: {
        title: "입주사 VOC 긴급 분류 및 담당 엔지니어 자동 배차",
        summary: "12층 회의실 냉방 불량 접수 -> 긴급도 '상(High)' 분류 -> 12층 담당 엔지니어 박OO 대리 스마트폰으로 즉시 출동 지령 발송.",
        status: "처리 중 (12분 내 현장 도착)",
        efficiency: "접수 후 8분 내 조치"
      }
    },
    {
      id: "bot",
      icon: Cpu,
      title: "설비 매뉴얼 & 도면 AI 어시스턴트",
      desc: "수천 쪽의 복잡한 빌딩 준공 도면과 비상 조치 매뉴얼을 AI에게 대화형으로 질문하면 최단 복구 절차와 밸브 위치를 즉시 안내합니다.",
      metrics: "비상 초동 조치 속도 3배 향상",
      previewData: {
        title: "FM Smart Assistant 도면 질의응답",
        summary: "Q: 'A동 4층 소방 스프링클러 차단 밸브 위치는?' -> AI: 'A동 4층 동측 파이프 닥트실(PS) 내부 상단 게이트 밸브 #SV-402번입니다.'",
        status: "즉답 완료 (0.8s)",
        efficiency: "정확도 100%"
      }
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#0D1117] text-white relative overflow-hidden">
      {/* Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:32px_32px] opacity-30 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 font-display mb-4">
              <Sparkles className="w-4 h-4" />
              <span>NEXT-GENERATION SMART FACILITY MANAGEMENT</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-display leading-[1.15] mb-6">
              AI × Facility Management
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
              사후 수리 중심의 전통적 건물 관리를 벗어나, 설비 고장을 사전에 예측하고 운영비를 획기적으로 줄이는 밸류에셋코리아만의 지능형 스마트 FM 플랫폼입니다.
            </p>
          </ScrollReveal>
        </div>

        {/* Interactive Feature Grid & Simulator Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Feature Buttons (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {aiFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              const isSelected = selectedDemo === idx;

              return (
                <ScrollReveal key={feat.id} direction="left" delay={idx * 0.08}>
                  <button
                    onClick={() => setSelectedDemo(idx)}
                    className={`w-full text-left p-5 rounded-xl border transition-all flex items-start gap-4 ${
                      isSelected
                        ? 'bg-slate-800/90 border-blue-500 shadow-[0_0_24px_rgba(37,99,235,0.25)]'
                        : 'bg-slate-900/50 border-slate-800 hover:bg-slate-800/50 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className={`text-sm font-bold tracking-tight ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                          {feat.title}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/60">
                          {feat.metrics}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right Live Simulation Card (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <ScrollReveal direction="right" delay={0.2} className="h-full">
              <div className="h-full rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-700/80 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative">
                {/* Screen Header */}
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      <span className="text-xs font-mono text-slate-400 ml-2 font-display">
                        VALUE_ASSET_AI_CONSOLE v2.6.4
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVE SYSTEM CONNECTED</span>
                    </div>
                  </div>

                  {/* Active Title and Insight */}
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>AI Model Insight & Analysis</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {aiFeatures[selectedDemo].previewData.title}
                    </h3>

                    <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {aiFeatures[selectedDemo].previewData.summary}
                    </div>
                  </div>

                  {/* Key Stats Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-3.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
                      <div className="text-[10px] text-slate-400 uppercase font-mono">가동 상태</div>
                      <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">
                        {aiFeatures[selectedDemo].previewData.status}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
                      <div className="text-[10px] text-slate-400 uppercase font-mono">효율 개선 지표</div>
                      <div className="text-xs sm:text-sm font-bold text-blue-400 mt-0.5">
                        {aiFeatures[selectedDemo].previewData.efficiency}
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 p-3.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
                      <div className="text-[10px] text-slate-400 uppercase font-mono">신뢰도</div>
                      <div className="text-xs sm:text-sm font-bold text-purple-400 mt-0.5">
                        99.8% Conf.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Call to Action */}
                <div className="pt-6 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    귀사의 건물에도 맞춤형 AI Smart FM 솔루션을 즉시 도입할 수 있습니다.
                  </div>
                  <button
                    onClick={() => onNavigate('/services/ai')}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <span>AI Smart FM 상세 보기</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
