/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate: (href: string) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-medium text-[#888888] font-display uppercase tracking-wider mb-6">
      <button
        onClick={() => onNavigate('/')}
        className="hover:text-[#111111] transition-colors flex items-center gap-1"
      >
        <Home className="w-3 h-3" />
        <span>HOME</span>
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3 h-3 text-[#CCCCCC]" />
            {isLast || !item.href ? (
              <span className="text-[#111111] font-semibold">{item.label}</span>
            ) : (
              <button
                onClick={() => onNavigate(item.href!)}
                className="hover:text-[#111111] transition-colors"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
