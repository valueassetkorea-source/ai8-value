/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Building, Calendar, Layers, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigateToContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNavigateToContact
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Content Scrollable */}
          <div className="overflow-y-auto flex-1">
            {/* Header Image with Overlay */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#111111]">
              <img
                src={project.image}
                alt={project.titleKo}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#2563EB] text-white">
                      {project.categoryLabel}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-white/20 text-white backdrop-blur-sm">
                      {project.serviceType}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {project.titleKo}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 font-display">
                    {project.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Body Specs */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Key Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#F8F9FA] border border-[#E8E8E8]">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#888888] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>위치</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#111111]">
                    {project.location}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#888888] flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>관리 연면적</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#111111]">
                    {project.grossFloorArea}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#888888] flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>건물 규모</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#111111]">
                    {project.scale}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#888888] flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>관리 기간</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#111111]">
                    {project.year}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#111111] uppercase tracking-wider font-display">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  {project.description}
                </p>
                <div className="text-xs text-[#777777] font-medium pt-1">
                  <span className="font-semibold text-[#333333]">관리 범위: </span>
                  {project.managementScope}
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#111111] uppercase tracking-wider font-display">
                  Key Management Performance
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-white border border-[#E8E8E8] shadow-sm flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#333333] font-medium leading-normal">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-[#E8E8E8] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#888888]">
                  유사 자산의 FM/PM 수탁 및 전문 컨설팅 제안서를 무료로 받아보실 수 있습니다.
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={onClose}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg border border-[#DDDDDD] text-xs font-semibold text-[#555555] hover:bg-[#F5F5F5] transition-colors"
                  >
                    닫기
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateToContact();
                    }}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-[#111111] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>자산관리 상담 문의</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
