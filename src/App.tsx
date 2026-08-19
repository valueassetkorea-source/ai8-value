/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, MessageSquareText, ChevronUp, ArrowUp } from 'lucide-react';
import { COMPANY_CONFIG } from './config/company';
import { SERVICES_DATA } from './data/services';

import { Header } from './components/Header';
import { Footer } from './components/Footer';

import { HomePage } from './pages/Home';
import { AboutPage } from './pages/About';
import { ServicesOverviewPage } from './pages/ServicesOverview';
import { ServiceDetailPage } from './pages/ServiceDetail';
import { PortfolioPage } from './pages/Portfolio';
import { GalleryPage } from './pages/Gallery';
import { RecruitPage } from './pages/Recruit';
import { ContactPage } from './pages/Contact';
import { LegalPage } from './pages/Legal';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync with browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Show / hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (path: string) => {
    if (path.startsWith('#')) {
      const el = document.querySelector(path);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (path.startsWith('http') || path.startsWith('tel:') || path.startsWith('mailto:')) {
      window.location.href = path;
      return;
    }

    // Standard internal client routing
    const targetPath = path.split('#')[0] || '/';
    const hash = path.includes('#') ? path.substring(path.indexOf('#')) : '';

    window.history.pushState({}, '', path);
    setCurrentPath(targetPath);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render appropriate view based on path
  const renderContent = () => {
    const normalized = currentPath.toLowerCase().replace(/\/$/, '') || '/';

    // 1. Home
    if (normalized === '/' || normalized === '') {
      return <HomePage onNavigate={navigateTo} />;
    }

    // 2. About
    if (normalized === '/about') {
      return <AboutPage onNavigate={navigateTo} />;
    }

    // 3. Services overview
    if (normalized === '/services') {
      return <ServicesOverviewPage onNavigate={navigateTo} />;
    }

    // 4. Service Detail Pages
    if (normalized.startsWith('/services/')) {
      const serviceId = normalized.replace('/services/', '');
      const service = SERVICES_DATA.find((s) => s.id === serviceId);

      if (service) {
        return <ServiceDetailPage service={service} onNavigate={navigateTo} />;
      }
      return <ServicesOverviewPage onNavigate={navigateTo} />;
    }

    // 5. Portfolio
    if (normalized === '/portfolio') {
      return <PortfolioPage onNavigate={navigateTo} />;
    }

    // 6. Gallery
    if (normalized === '/gallery') {
      return <GalleryPage onNavigate={navigateTo} />;
    }

    // 7. Recruit
    if (normalized === '/recruit') {
      return <RecruitPage onNavigate={navigateTo} />;
    }

    // 8. Contact
    if (normalized === '/contact') {
      return <ContactPage onNavigate={navigateTo} />;
    }

    // 9. Legal
    if (normalized === '/privacy') {
      return <LegalPage initialTab="privacy" onNavigate={navigateTo} />;
    }
    if (normalized === '/terms') {
      return <LegalPage initialTab="terms" onNavigate={navigateTo} />;
    }

    // Fallback to Home
    return <HomePage onNavigate={navigateTo} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white">
      {/* Universal Global Header */}
      <Header currentPath={currentPath} onNavigate={navigateTo} />

      {/* Main Dynamic View Content */}
      <main className="flex-1 w-full">{renderContent()}</main>

      {/* Universal Global 5-Column Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating Quick Action Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Quick Phone Call Pill */}
        <a
          href={`tel:${COMPANY_CONFIG.telephone}`}
          className="px-4 py-2.5 rounded-full bg-white border border-[#E0E0E0] shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-lg text-xs font-bold text-[#111111] flex items-center gap-2 hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-all group"
          title="대표전화 바로 연결"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <Phone className="w-3.5 h-3.5 text-[#2563EB] group-hover:text-emerald-400" />
          <span className="font-mono">{COMPANY_CONFIG.telephone}</span>
        </a>

        {/* Quick Inquire Button */}
        <button
          onClick={() => navigateTo('/contact')}
          className="px-5 py-3 rounded-full bg-[#111111] hover:bg-[#2563EB] text-white text-xs font-bold shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
        >
          <MessageSquareText className="w-4 h-4" />
          <span>온라인 견적 문의</span>
        </button>

        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white border border-[#E0E0E0] shadow-md flex items-center justify-center text-[#555555] hover:text-black hover:border-black transition-all"
            title="맨 위로 이동"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
