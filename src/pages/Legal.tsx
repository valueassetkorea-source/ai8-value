/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { COMPANY_CONFIG } from '../config/company';

export const LegalPage: React.FC<{ initialTab?: 'privacy' | 'terms'; onNavigate: (path: string) => void }> = ({
  initialTab = 'privacy',
  onNavigate
}) => {
  const [tab, setTab] = useState<'privacy' | 'terms'>(initialTab);

  return (
    <div className="w-full">
      <PageHero
        eyebrow="LEGAL & COMPLIANCE"
        titleEn="Terms & Privacy Policy"
        titleKo={tab === 'privacy' ? '개인정보처리방침' : '이용약관'}
        description="밸류에셋코리아는 정보통신망법 및 개인정보보호법을 철저히 준수하여 고객의 소중한 정보를 안전하게 보호합니다."
        breadcrumbs={[
          { label: "LEGAL", href: "/privacy" },
          { label: tab === 'privacy' ? '개인정보처리방침' : '이용약관' }
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-20 bg-white border-b border-[#E8E8E8]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          {/* Tab Switcher */}
          <div className="flex border-b border-[#E8E8E8] mb-12">
            <button
              onClick={() => setTab('privacy')}
              className={`pb-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider font-display border-b-2 transition-all ${
                tab === 'privacy'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#888888] hover:text-[#111111]'
              }`}
            >
              개인정보처리방침 (Privacy Policy)
            </button>
            <button
              onClick={() => setTab('terms')}
              className={`pb-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider font-display border-b-2 transition-all ${
                tab === 'terms'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#888888] hover:text-[#111111]'
              }`}
            >
              이용약관 (Terms of Use)
            </button>
          </div>

          {tab === 'privacy' ? (
            <div className="prose prose-sm max-w-none text-[#555555] space-y-6 leading-relaxed font-light">
              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 1 조 (개인정보의 처리 목적)</h3>
              <p>
                {COMPANY_CONFIG.companyName}(이하 '회사')는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며 이용 목적이 변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                <li>고객 온라인 문의, 상담 신청, RFP 접수 및 피드백 회신</li>
                <li>채용 지원자의 본인 확인 및 입사 전형 진행</li>
                <li>건물 관리 서비스 견적 산출 및 방문 상담 예약 관리</li>
              </ul>

              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 2 조 (처리하는 개인정보의 항목)</h3>
              <p>회사는 다음의 개인정보 항목을 처리하고 있습니다.</p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                <li>수집항목: 회사명, 성명, 연락처(휴대전화번호 또는 유선번호), 이메일, 자산 위치 및 규모</li>
                <li>수집방법: 홈페이지 문의 폼(Form), 유선 상담, 이메일 접수</li>
              </ul>

              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 3 조 (개인정보의 보유 및 이용기간)</h3>
              <p>
                회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                <li>고객 문의 및 제안 접수 내역: 문의 처리 완료 후 3년</li>
                <li>채용 지원 서류: 채용 전형 종료 후 6개월</li>
              </ul>

              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 4 조 (개인정보 보호책임자)</h3>
              <p>
                회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
              </p>
              <div className="p-5 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] text-xs space-y-1.5 font-normal">
                <div><strong className="text-[#111111]">개인정보 보호책임자:</strong> 경영지원본부 정보보호팀</div>
                <div><strong className="text-[#111111]">연락처:</strong> {COMPANY_CONFIG.telephone}</div>
                <div><strong className="text-[#111111]">이메일:</strong> {COMPANY_CONFIG.email}</div>
              </div>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-[#555555] space-y-6 leading-relaxed font-light">
              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 1 조 (목적)</h3>
              <p>
                본 약관은 {COMPANY_CONFIG.companyName}(이하 "회사")이 운영하는 공식 웹사이트(이하 "사이트")에서 제공하는 모든 서비스의 이용조건 및 절차, 이용자와 회사의 권리, 의무, 책임사항을 규정함을 목적으로 합니다.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 2 조 (저작권의 귀속 및 이용제한)</h3>
              <p>
                회사가 작성한 저작물에 대한 저작권 기타 지적재산권은 회사에 귀속합니다. 이용자는 사이트를 이용함으로써 얻은 정보 중 회사에게 지적재산권이 귀속된 정보를 회사의 사전 승낙 없이 복제, 송신, 출판, 배포, 방송 기타 방법에 의하여 영리목적으로 이용하거나 제3자에게 이용하게 하여서는 안 됩니다.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight">제 3 조 (면책조항)</h3>
              <p>
                회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 경우에는 서비스 제공에 관한 책임이 면제됩니다.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
