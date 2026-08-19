/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { COMPANY_CONFIG } from '../config/company';

interface StatItemProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
  duration?: number;
}

const StatCounterItem: React.FC<StatItemProps> = ({
  value,
  suffix = "",
  prefix = "",
  label,
  sublabel,
  duration = 2000
}) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = value;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * (end - start) + start);

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [hasStarted, value, duration]);

  return (
    <div
      ref={itemRef}
      className="p-6 md:p-8 rounded-sm bg-white border border-[#E8E8E8] transition-all hover:border-[#111111] flex flex-col justify-between"
    >
      <div className="text-[32px] sm:text-[38px] lg:text-[44px] font-semibold text-[#111111] font-display tracking-tight leading-none mb-4 flex items-baseline">
        <span>{prefix}</span>
        <span>{count.toLocaleString()}</span>
        <span className="text-[#111111] text-xl sm:text-2xl ml-0.5 opacity-80">{suffix}</span>
      </div>
      <div>
        <div className="text-xs sm:text-sm font-semibold text-[#111111] mb-1">
          {label}
        </div>
        <div className="text-[11px] uppercase tracking-widest font-bold text-[#111111]/40 font-display">
          {sublabel}
        </div>
      </div>
    </div>
  );
};

export const StatsCounterSection: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-white border-b border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCounterItem
            value={COMPANY_CONFIG.specialistCount}
            suffix="+"
            label="전문 기술 인력"
            sublabel="Professional Staff"
          />
          <StatCounterItem
            value={2026 - COMPANY_CONFIG.establishedYear}
            suffix="년+"
            label="신뢰의 업력"
            sublabel="Years Experience"
          />
          <StatCounterItem
            value={COMPANY_CONFIG.managedPropertiesCount}
            suffix="개소"
            label="누적 관리 자산"
            sublabel="Client Assets"
          />
          <StatCounterItem
            value={125}
            suffix="만㎡+"
            label="누적 수탁 연면적"
            sublabel="Managed Area"
          />
        </div>
      </div>
    </section>
  );
};
