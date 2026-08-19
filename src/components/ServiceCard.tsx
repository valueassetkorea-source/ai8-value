/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ServiceDetail } from '../types';

interface ServiceCardProps {
  service: ServiceDetail;
  onNavigate: (href: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onNavigate }) => {
  return (
    <button
      onClick={() => onNavigate(service.href)}
      className="group text-left p-8 rounded-sm bg-white border border-[#E8E8E8] hover:border-[#111111] transition-all duration-200 flex flex-col justify-between h-full relative overflow-hidden focus:outline-none"
    >
      {/* Top Number and Arrow */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="text-[11px] font-mono font-bold text-[#111111]/40 group-hover:text-[#111111] transition-colors">
            {service.number}
          </span>
          <div className="w-8 h-8 rounded-sm bg-[#F4F4F5] group-hover:bg-[#111111] group-hover:text-white transition-all flex items-center justify-center text-[#555555]">
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Titles */}
        <h3 className="text-xl sm:text-2xl font-semibold text-[#111111] font-display tracking-tight mb-1 group-hover:opacity-80 transition-opacity">
          {service.title}
        </h3>
        <h4 className="text-xs font-semibold text-[#666666] mb-4">
          {service.titleKo}
        </h4>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed line-clamp-3 mb-6">
          {service.description}
        </p>
      </div>

      {/* Bottom Service Scope Tags Preview */}
      <div className="pt-4 border-t border-[#F0F0F0] flex flex-wrap gap-1.5 mt-auto">
        {service.scopeList.slice(0, 3).map((scope, idx) => (
          <span
            key={idx}
            className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#F9F9F9] text-[#666666] border border-[#EEEEEE]"
          >
            {scope}
          </span>
        ))}
      </div>
    </button>
  );
};
