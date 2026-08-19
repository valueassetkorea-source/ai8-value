/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CoreValueItem } from '../types';

export const CORE_VALUES: CoreValueItem[] = [
  {
    number: "01",
    titleEn: "Principles & Compliance",
    titleKo: "원칙 준수 관리",
    description: "법정 안전 기준과 건축물 관리 규정을 100% 완벽히 준수하며, 타협하지 않는 원칙으로 자산의 무사고 무장애를 실현합니다.",
    iconName: "ShieldCheck"
  },
  {
    number: "02",
    titleEn: "Optimal Asset Value",
    titleKo: "자산 최적 운영",
    description: "선제적인 예방 정비와 능동적인 임대 마케팅을 통해 자산의 운영비용(OpEx)은 낮추고 순영업수익(NOI)을 극대화합니다.",
    iconName: "TrendingUp"
  },
  {
    number: "03",
    titleEn: "Client Satisfaction",
    titleKo: "고객 감동 관리",
    description: "소유주에게는 투명하고 정량적인 신뢰를, 입주사에게는 쾌적하고 안전한 공간 경험을 선사하여 최고의 파트너십을 구축합니다.",
    iconName: "HeartHandshake"
  },
  {
    number: "04",
    titleEn: "Smart FM & AI",
    titleKo: "Smart FM 혁신",
    description: "IoT 센서, AI 설비 예지 보전, 모바일 클라우드 기반의 첨단 기술을 융합하여 미래지향적인 스마트빌딩 관리를 선도합니다.",
    iconName: "Cpu"
  }
];

export const CEO_MESSAGE = {
  name: "김 진 우",
  title: "밸류에셋코리아 대표이사",
  englishTitle: "Chief Executive Officer & Founder",
  greeting: "공간에 숨결을 불어넣고, 자산의 내일을 만듭니다.",
  paragraphs: [
    "밸류에셋코리아 홈페이지를 찾아주신 고객 및 파트너 여러분께 진심으로 감사드립니다.",
    "현대 사회에서 부동산은 단순한 콘크리트 구조물이 아닙니다. 그 안에서 일하는 사람들의 꿈과 기업의 비즈니스가 싹트고, 수많은 경제적 가치가 순환하는 살아있는 유기체입니다.",
    "2012년 출범 이래 밸류에셋코리아는 'FM(시설) · PM(임대) · AM(자산운용)'의 분절된 영역을 하나로 통합하여, 대한민국 부동산 관리 시장의 새로운 기준을 제시해 왔습니다.",
    "우리는 140여 명의 각 분야 최고 엔지니어와 자산운용 전문가들의 헌신, 그리고 최첨단 AI 스마트빌딩 기술을 결합하여 부동산 자산이 지닌 잠재 가치를 최고치로 끌어올립니다.",
    "소유주에게는 가장 든든한 수익 파트너로, 입주사에게는 가장 쾌적하고 안전한 공간의 동반자로 언제나 함께하겠습니다.",
    "감사합니다."
  ],
  quote: "우리가 관리하는 것은 단순한 평수가 아니라, 고객의 신뢰와 미래의 가치입니다."
};

export const COMPANY_VISION = {
  mainVision: "대한민국 No.1 통합 부동산 자산관리 & Smart FM 솔루션 기업",
  subVision: "데이터와 사람 중심의 지속 가능한 부동산 생태계를 창조합니다.",
  pillars: [
    {
      title: "기술 혁신 (Tech Innovation)",
      desc: "AI 및 디지털 트윈 기반 자산 무중단 예지 보전 체계 구축"
    },
    {
      title: "신뢰와 투명성 (Transparency)",
      desc: "정량적 데이터와 공인 회계 기준에 입각한 정직한 수지 리포팅"
    },
    {
      title: "지속가능 ESG (Sustainable ESG)",
      desc: "에너지 20% 절감 및 친환경 Green Care를 통한 탄소 중립 선도"
    }
  ]
};

export const ORGANIZATION_CHART = [
  {
    department: "경영총괄 (CEO / Board)",
    teams: ["이사회", "경영기획실", "준법감시팀 (Audit)"]
  },
  {
    department: "FM 사업본부 (Facility Management)",
    teams: ["기술운영 1팀 (오피스)", "기술운영 2팀 (복합몰/물류)", "방재·소방안전팀", "에너지엔지니어링팀"]
  },
  {
    department: "PM/AM 사업본부 (Property & Asset Management)",
    teams: ["임대차마케팅팀", "자산운용·투자자문팀", "수지회계정산팀", "테넌트케어팀"]
  },
  {
    department: "특수사업본부 (Security & Cleaning)",
    teams: ["보안의전운영팀 (경비지도)", "환경위생관리팀 (GreenCare)", "CS교육센터"]
  },
  {
    department: "Smart FM 연구소 (R&D)",
    teams: ["AI 시스템개발팀", "IoT 센서네트워크팀", "디지털트윈TF"]
  }
];
