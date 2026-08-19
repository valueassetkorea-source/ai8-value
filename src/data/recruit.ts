/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RecruitJobItem } from '../types';

export const RECRUIT_DATA: RecruitJobItem[] = [
  {
    id: "fm-engineer-senior",
    department: "FM 사업본부",
    title: "프라임급 빌딩 기계/전기 특급 엔지니어 (소장/팀장급)",
    careerType: "경력",
    employmentType: "정규직",
    location: "서울 강남구 / 중구",
    responsibilities: [
      "프라임급 대형 오피스 빌딩 시설 운영 총괄 및 설비 점검 지휘",
      "전기안전관리자 또는 기계설비유지관리자 법정 선임 및 대관 업무",
      "연간 시설 예방정비(PM) 계획 수립 및 유지보수 외주 업체 공정 관리",
      "빌딩 에너지 절감 BEMS 운영 및 월간 기술 리포트 작성"
    ],
    qualifications: [
      "건축기계설비기사, 전기기사, 공조냉동기계기사, 소방설비기사 중 1개 이상 자격증 보유자",
      "대형 빌딩(연면적 3만㎡ 이상) 시설관리 경력 5년 이상",
      "관련 법정 선임 결격사유가 없는 자"
    ],
    preferred: [
      "특급 기계/전기 기술자 등급 보유자 우대",
      "LEED 인증 빌딩 운영 유경험자 우대",
      "CAD 도면 해독 및 견적 검토 가능자"
    ],
    deadline: "채용 시 마감"
  },
  {
    id: "pm-leasing-manager",
    department: "PM/AM 사업본부",
    title: "상업용 부동산 PM / 임대차 마케팅 매니저",
    careerType: "경력",
    employmentType: "정규직",
    location: "서울 본사 (테헤란로)",
    responsibilities: [
      "오피스/상업시설 임대 마케팅 및 테넌트 유치",
      "임대차 계약 체결, 계약 갱신 협상 및 렌트롤(Rent Roll) 관리",
      "월간 관리비 수지 결산 및 임대료 수납 관리",
      "소유주 보고용 분기/연간 PM 자산 운용 리포트 작성"
    ],
    qualifications: [
      "상업용 부동산 PM 또는 에이전시 경력 3년 이상",
      "임대차 계약서 검토 및 엑셀 재무 모델링 역량 보유자",
      "우수한 커뮤니케이션 및 협상 스킬"
    ],
    preferred: [
      "공인중개사, 투자자산운용사, CCIM 자격 보유자 우대",
      "글로벌 부동산 컨설팅사 근무 경험자 우대"
    ],
    deadline: "채용 시 마감"
  },
  {
    id: "ai-smart-developer",
    department: "Smart FM 연구소",
    title: "AI 스마트빌딩 IoT / 데이터 엔지니어",
    careerType: "경력",
    employmentType: "정규직",
    location: "서울 본사 (테헤란로)",
    responsibilities: [
      "빌딩 IoT 센서 데이터 수집 파이프라인 및 백엔드 시스템 개발",
      "설비 진동/온도 데이터 기반 이상 감지 머신러닝 모델 운영",
      "스마트 FM 모바일 앱 및 웹 대시보드 API 설계",
      "LLM 기반 보고서 자동화 파이프라인 고도화"
    ],
    qualifications: [
      "Python, Node.js / TypeScript 기반 백엔드 개발 경력 3년 이상",
      "시계열 데이터 처리 및 REST / MQTT 프로토콜 이해자",
      "클라우드(GCP, AWS) 환경 인프라 구축 경험자"
    ],
    preferred: [
      "스마트 팩토리 또는 빌딩 IoT 관제 시스템 개발 유경험자",
      "BEMS / Modbus / BACnet 등 빌딩 통신 프로토콜 유경험자"
    ],
    deadline: "2026.04.30"
  },
  {
    id: "security-supervisor",
    department: "특수사업본부",
    title: "본사 경비지도사 및 보안 운영 총괄",
    careerType: "경력",
    employmentType: "정규직",
    location: "서울 본사 및 수도권 현장",
    responsibilities: [
      "경비업법에 따른 일반경비지도사 직무 수행 및 선임",
      "수도권 관리 사업장 보안 대원 정기 직무/CS 교육 실시",
      "현장 보안 취약점 점검 및 보안 장비(CCTV, 출입통제) 감사",
      "신규 수주 현장 경비 포메이션 및 인력 세팅 지원"
    ],
    qualifications: [
      "일반경비지도사 자격증 소지자 (필수)",
      "보안/경비 전문 업체 경비지도사 실무 경력 3년 이상",
      "운전면허 소지 및 현장 순회 출장 가능자"
    ],
    preferred: [
      "무도 단증 보유자 및 군/경 간부 출신 우대",
      "프라임 오피스 로비 보안 운영 경험자"
    ],
    deadline: "채용 시 마감"
  }
];

export const WELFARE_BENEFITS = [
  {
    category: "성장과 보상",
    items: [
      "연간 성과급 및 우수 사원 포상 제도",
      "직무 관련 공인 자격증(기술사/기사/CCIM 등) 취득 축하금 및 월 수당 지급",
      "외부 전문 교육 및 도서 구매비 전액 지원"
    ]
  },
  {
    category: "건강과 휴식",
    items: [
      "매년 대학병원급 종합건강검진 지원 (배우자 포함)",
      "하계휴가 및 리프레시 휴가비 지원",
      "전국 특급 호텔 및 리조트 법인 콘도 제휴 이용"
    ]
  },
  {
    category: "워라밸 & 생활 지원",
    items: [
      "시차출퇴근제(유연근무제) 운영",
      "경조사 휴가 및 경조금, 화환 지원",
      "명절 귀향비 및 생일 축하 상품권 지급",
      "사내 카페테리아 및 고급 커피/간식 무제한 제공"
    ]
  }
];
