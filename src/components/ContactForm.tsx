/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, Mail, Building2, ShieldCheck, Lock } from 'lucide-react';
import { InquiryFormData } from '../types';
import { COMPANY_CONFIG } from '../config/company';

interface ContactFormProps {
  initialServiceType?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialServiceType = "FM 관리" }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
    serviceType: initialServiceType,
    message: "",
    propertyLocation: "",
    propertyScale: "",
    privacyAgreed: false
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceOptions = [
    "FM 관리 (시설운영·안전)",
    "PM 관리 (임대·수지)",
    "AM 관리 (자산운용·투자자문)",
    "보안·경비 솔루션",
    "미화·환경위생 케어",
    "FM·PM 전문 컨설팅",
    "AI & Smart Building 도입",
    "신규 수주 및 통합 제안요청",
    "기타 문의"
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.contactName.trim()) {
      newErrors.contactName = "담당자명을 입력해 주세요.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "연락처(전화번호)를 입력해 주세요.";
    } else if (!/^[\d-+\s()]{8,20}$/.test(formData.phone.trim())) {
      newErrors.phone = "올바른 전화번호 형식으로 입력해 주세요.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "이메일 주소를 입력해 주세요.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "올바른 이메일 주소 형식을 입력해 주세요.";
    }

    if (!formData.serviceType) {
      newErrors.serviceType = "문의 유형을 선택해 주세요.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "문의 내용을 최소 10자 이상 구체적으로 작성해 주세요.";
    }

    if (!formData.privacyAgreed) {
      newErrors.privacyAgreed = "개인정보 수집 및 이용에 동의하셔야 접수가 가능합니다.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        companyName: "",
        contactName: "",
        phone: "",
        email: "",
        serviceType: "FM 관리 (시설운영·안전)",
        message: "",
        propertyLocation: "",
        propertyScale: "",
        privacyAgreed: false
      });
    }, 1000);
  };

  return (
    <div className="bg-white rounded-sm border border-[#E8E8E8] p-6 sm:p-10 lg:p-12">
      {isSubmitted ? (
        <div className="text-center py-12 space-y-6">
          <div className="w-16 h-16 rounded-sm bg-[#111111] text-white flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold text-[#111111] tracking-tight">
              문의가 성공적으로 접수되었습니다.
            </h3>
            <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-md mx-auto leading-relaxed font-light">
              밸류에셋코리아 담당자가 내용을 면밀히 검토한 후 24시간(영업일 기준) 이내에 기재해주신 연락처 및 이메일로 신속히 답변드리겠습니다.
            </p>
          </div>
          <div className="p-4 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8] text-xs text-[#6B6B6B] max-w-md mx-auto font-light">
            긴급 문의 사항은 대표전화 <strong className="text-[#111111] font-medium">{COMPANY_CONFIG.telephone}</strong> 로 연락 주시면 바로 상담이 가능합니다.
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-2.5 rounded-sm bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider font-display hover:bg-[#333333] transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Company Name */}
            <div>
              <label htmlFor="companyName" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
                회사명 / 단체명 <span className="text-[#888888] font-normal lowercase">(optional)</span>
              </label>
              <input
                id="companyName"
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="예: (주)가치에셋투자운용"
                className="w-full px-4 py-2.5 text-xs rounded-sm border border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111] focus:outline-none transition-colors"
              />
            </div>

            {/* Contact Person Name */}
            <div>
              <label htmlFor="contactName" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
                담당자 성함 <span className="text-[#111111]">*</span>
              </label>
              <input
                id="contactName"
                type="text"
                value={formData.contactName}
                onChange={(e) => {
                  setFormData({ ...formData, contactName: e.target.value });
                  if (errors.contactName) setErrors({ ...errors, contactName: "" });
                }}
                placeholder="예: 홍길동 팀장"
                className={`w-full px-4 py-2.5 text-xs rounded-sm border ${
                  errors.contactName ? 'border-red-500 bg-red-50/20' : 'border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111]'
                } focus:outline-none transition-colors`}
              />
              {errors.contactName && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.contactName}</span>
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
                연락처 <span className="text-[#111111]">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: "" });
                }}
                placeholder="예: 010-1234-5678 또는 02-588-7200"
                className={`w-full px-4 py-2.5 text-xs rounded-sm border ${
                  errors.phone ? 'border-red-500 bg-red-50/20' : 'border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111]'
                } focus:outline-none transition-colors`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
                이메일 <span className="text-[#111111]">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
                placeholder="예: contact@company.com"
                className={`w-full px-4 py-2.5 text-xs rounded-sm border ${
                  errors.email ? 'border-red-500 bg-red-50/20' : 'border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111]'
                } focus:outline-none transition-colors`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* Service Type Dropdown */}
          <div>
            <label htmlFor="serviceType" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
              문의 유형 <span className="text-[#111111]">*</span>
            </label>
            <select
              id="serviceType"
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="w-full px-4 py-2.5 text-xs rounded-sm border border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111] focus:outline-none transition-colors"
            >
              {serviceOptions.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Property Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-sm bg-[#F9F9F9] border border-[#E8E8E8]">
            <div>
              <label htmlFor="propertyLocation" className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider font-display mb-1">
                대상 자산 위치 / 주소 (선택)
              </label>
              <input
                id="propertyLocation"
                type="text"
                value={formData.propertyLocation}
                onChange={(e) => setFormData({ ...formData, propertyLocation: e.target.value })}
                placeholder="예: 서울 강남구 테헤란로 일대"
                className="w-full px-3 py-2 text-xs rounded-sm border border-[#E8E8E8] bg-white focus:border-[#111111] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="propertyScale" className="block text-[10px] font-bold text-[#888888] uppercase tracking-wider font-display mb-1">
                건물 규모 / 연면적 (선택)
              </label>
              <input
                id="propertyScale"
                type="text"
                value={formData.propertyScale}
                onChange={(e) => setFormData({ ...formData, propertyScale: e.target.value })}
                placeholder="예: 지하 5층~지상 20층 / 약 35,000㎡"
                className="w-full px-3 py-2 text-xs rounded-sm border border-[#E8E8E8] bg-white focus:border-[#111111] focus:outline-none"
              />
            </div>
          </div>

          {/* Message Textarea */}
          <div>
            <label htmlFor="message" className="block text-[11px] font-bold text-[#111111] uppercase tracking-wider font-display mb-1.5">
              문의 및 제안요청 내용 <span className="text-[#111111]">*</span>
            </label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value });
                if (errors.message) setErrors({ ...errors, message: "" });
              }}
              placeholder="현재 직면한 자산 관리 애로사항, 원하시는 관리 범위, 입찰 일정 또는 예산안 등 문의사항을 자유롭게 작성해 주세요."
              className={`w-full px-4 py-3 text-xs rounded-sm border ${
                errors.message ? 'border-red-500 bg-red-50/20' : 'border-[#E8E8E8] bg-[#F9F9F9] focus:bg-white focus:border-[#111111]'
              } focus:outline-none transition-colors resize-y`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {/* Privacy Agreement */}
          <div className="p-4 rounded-sm border border-[#E8E8E8] bg-[#F9F9F9]">
            <div className="flex items-start gap-3">
              <input
                id="privacyAgreed"
                type="checkbox"
                checked={formData.privacyAgreed}
                onChange={(e) => {
                  setFormData({ ...formData, privacyAgreed: e.target.checked });
                  if (errors.privacyAgreed) setErrors({ ...errors, privacyAgreed: "" });
                }}
                className="w-4 h-4 mt-0.5 rounded-sm accent-[#111111] border-[#CCCCCC]"
              />
              <label htmlFor="privacyAgreed" className="text-xs text-[#6B6B6B] leading-relaxed select-none font-light">
                <span className="font-medium text-[#111111]">[필수]</span> 개인정보 수집 및 이용에 동의합니다. 
                <span className="text-[#888888] block text-[11px] mt-0.5">
                  수집항목: 회사명, 성명, 연락처, 이메일 | 수집목적: 고객 문의 처리 및 사업 제안 상담 | 보유기간: 문의 처리 완료 후 3년간 보관
                </span>
              </label>
            </div>
            {errors.privacyAgreed && (
              <p className="mt-2 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.privacyAgreed}</span>
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-sm bg-[#111111] hover:bg-[#333333] text-white font-semibold text-xs uppercase tracking-widest font-display transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Submit Proposal Request</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
