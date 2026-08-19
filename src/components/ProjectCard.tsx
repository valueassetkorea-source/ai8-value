/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, MapPin, Building, Calendar } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group cursor-pointer rounded-sm bg-white border border-[#E8E8E8] overflow-hidden hover:border-[#111111] transition-all duration-200 flex flex-col h-full"
    >
      {/* Micro-zoom Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2F2F2]">
        <img
          src={project.image}
          alt={project.titleKo}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            // Fallback to high quality building image if local file not yet uploaded
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop";
          }}
        />
        {/* Category Tag */}
        <div className="absolute top-4 left-4 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase bg-white/95 text-[#111111] shadow-sm backdrop-blur-sm font-display">
            {project.categoryLabel}
          </span>
          <span className="px-2 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase bg-[#111111] text-white shadow-sm font-display">
            {project.serviceType}
          </span>
        </div>

        {/* Hover View Button Overlay */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-4 py-2 rounded-sm bg-white text-[#111111] text-xs font-semibold uppercase tracking-wider shadow-lg flex items-center gap-1.5 font-display">
            <span>상세정보 보기</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#888888] font-display mb-1.5">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#111111]" />
              {project.location}
            </span>
            <span className="font-mono">{project.year}</span>
          </div>

          <h3 className="text-lg font-semibold text-[#111111] tracking-tight group-hover:opacity-80 transition-opacity mb-0.5">
            {project.titleKo}
          </h3>
          <p className="text-xs text-[#888888] font-display mb-2.5">
            {project.title}
          </p>

          <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed line-clamp-2 mb-4">
            {project.description}
          </p>
        </div>

        {/* Specs footer */}
        <div className="pt-3 border-t border-[#F0F0F0] flex items-center justify-between text-xs">
          <div className="text-[#666666] flex items-center gap-1">
            <Building className="w-3.5 h-3.5 text-[#888888]" />
            <span className="font-semibold text-[#111111]">{project.grossFloorArea}</span>
          </div>
          <div className="text-[#111111] font-semibold text-[11px] uppercase tracking-wider font-display flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
            <span>View Detail</span>
            <ArrowUpRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};
