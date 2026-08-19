/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "gfc-tower",
    number: "01",
    title: "GFC Tower Prime",
    titleKo: "강남 GFC 프라임 타워",
    category: "OFFICE",
    categoryLabel: "오피스 자산",
    serviceType: "Integrated",
    location: "서울특별시 강남구 테헤란로",
    grossFloorArea: "212,500㎡",
    scale: "지하 8층 / 지상 45층",
    managementScope: "종합 FM · 테넌트 PM · 지능형 보안",
    year: "2023 - 현재",
    description: "글로벌 IT 기업 및 금융사들이 밀집한 강남 핵심 랜드마크 프라임 오피스로, 무중단 24시간 시설 운영과 스마트 BEMS를 통한 18% 에너지 절감을 달성하고 있습니다.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    client: "글로벌 부동산 투자 사모펀드",
    highlights: [
      "국내 최고 수준의 기계·전기 무중단 이중화 시스템 유지",
      "LEED Platinum 친환경 최고등급 인증 갱신 지원",
      "입주사 만족도 조사 98.4점 달성"
    ]
  },
  {
    id: "cbd-center-one",
    number: "02",
    title: "Centrum Plaza CBD",
    titleKo: "을지로 센트럼 플라자",
    category: "OFFICE",
    categoryLabel: "오피스 자산",
    serviceType: "FM",
    location: "서울특별시 중구 을지로",
    grossFloorArea: "148,000㎡",
    scale: "지하 7층 / 지상 32층",
    managementScope: "전기·기계·방재 정밀 FM · 특수 대리석 미화",
    year: "2021 - 현재",
    description: "도심 핵심권역(CBD)의 대형 금융 빌딩으로 노후된 공조 시스템을 전면 현대화하고 AI 예방정비 솔루션을 최초 적용한 벤치마크 자산입니다.",
    image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop",
    client: "국내 대형 금융지주사",
    highlights: [
      "AI 진동 센서 도입으로 공조 팬 베어링 파손 사전 차단",
      "연간 공용부 관리비 1억 4천만 원 절감",
      "화재 안전 종합 정밀점검 0건 결함"
    ]
  },
  {
    id: "starfield-mall",
    number: "03",
    title: "Aura Square Mall",
    titleKo: "아우라 스퀘어 복합몰",
    category: "COMMERCIAL",
    categoryLabel: "상업시설",
    serviceType: "PM",
    location: "경기도 성남시 분당구",
    grossFloorArea: "95,400㎡",
    scale: "지하 5층 / 지상 12층",
    managementScope: "F&B/리테일 MD 재편 PM · 고객 안전 경비",
    year: "2022 - 현재",
    description: "일일 3만 명 이상이 방문하는 대규모 복합 라이프스타일 쇼핑몰로, 공실률 0% 달성 및 쾌적한 고객 동선 미화 시스템을 가동하고 있습니다.",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?q=80&w=1200&auto=format&fit=crop",
    client: "유통 전문 리츠사",
    highlights: [
      "인기 F&B 브랜드 14개사 신규 유치로 매출 28% 신장",
      "유동인구 분석 기반 피크타임 화장실 청결도 100% 유지",
      "지하 주차장 스마트 유도 관제 구축"
    ]
  },
  {
    id: "eumseong-yongsan-logistics",
    number: "04",
    title: "Eumseong Yongsan Mega Logistics Hub",
    titleKo: "음성 용산 복합물류센터",
    category: "LOGISTICS",
    categoryLabel: "물류 자산",
    serviceType: "Integrated",
    location: "충청북도 음성군 용산산업단지",
    grossFloorArea: "168,500㎡",
    scale: "지하 2층 / 지상 5층 (전층 직통 램프웨이 & 다층 접안 데크)",
    managementScope: "상온·저온 복합설비 FM · 자동화 도크 관제 · 화물 입출차 보안",
    year: "2024 - 현재",
    description: "중부내륙 고속도로망의 핵심 요충지인 음성 용산산단에 위치한 최첨단 복합 물류센터로, 전층 대형 화물차량 직통 진입 램프와 상·저온 스마트 물류 자동화 설비의 통합 시설운영(FM) 및 안전 관리를 총괄합니다.",
    image: "/images/eumseong-logistics.png",
    client: "국내 대형 물류 인프라 리츠 & E-Commerce 전용 허브",
    highlights: [
      "전층 대형 화물 트레일러 직통 램프 및 40여 개 동시 접안 도크 실시간 관제",
      "상온·저온 복합 항온항습 및 냉동 설비 고장 제로(Zero-Down) 24시간 가동",
      "스마트 BEMS 연동 에너지 절감 및 특수 소방 조기 진압 시스템 구축"
    ]
  },
  {
    id: "incheon-logistics-hub",
    number: "05",
    title: "Incheon Sky Logistics Center",
    titleKo: "인천 스카이 복합물류센터",
    category: "LOGISTICS",
    categoryLabel: "물류 자산",
    serviceType: "Integrated",
    location: "인천광역시 서구 청라국제도시",
    grossFloorArea: "185,000㎡",
    scale: "지상 7층 (램프웨이 직통)",
    managementScope: "초저온/상온 복합 설비 FM · 화물 관제 보안",
    year: "2023 - 현재",
    description: "수도권 당일 배송을 담당하는 메가 물류 허브로, 영하 25도 냉동 설비의 안정적 온도 유지와 대형 트럭 안전 유도 체계를 24시간 가동합니다.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop",
    client: "글로벌 물류 인프라 펀드",
    highlights: [
      "냉동·냉장 설비 고장율 0% (듀얼 비상발전 시스템)",
      "위험물 취급 구역 소방 방재 완벽 대응",
      "도크(Dock) 관리 자동화 연동"
    ]
  },
  {
    id: "hannam-luxury-residence",
    number: "06",
    title: "Hannam The Heritage",
    titleKo: "한남 더 헤리티지 레지던스",
    category: "RESIDENTIAL",
    categoryLabel: "고급 주거",
    serviceType: "PM",
    location: "서울특별시 용산구 한남동",
    grossFloorArea: "62,000㎡",
    scale: "총 120세대 (최고 10층)",
    managementScope: "컨시어지 의전 · 호텔식 커뮤니티 · 프리미엄 보안",
    year: "2024 - 현재",
    description: "대한민국 상위 0.1%를 위한 하이엔드 주거 단지로, 24시간 발렛, 프라이빗 라운지 운영 및 철저한 3단계 보안 검색을 운영합니다.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    client: "입주자대표회의",
    highlights: [
      "특급 호텔 출신 전문 컨시어지 지배인 배치",
      "세대별 전담 버틀러 및 발렛 서비스 체계화",
      "사생활 침해 방지 특수 보안 순찰 프로토콜"
    ]
  },
  {
    id: "pangyo-tech-valley",
    number: "07",
    title: "Pangyo AI Innovation Complex",
    titleKo: "판교 AI 혁신 복합단지",
    category: "MIXED-USE",
    categoryLabel: "복합단지",
    serviceType: "Smart FM",
    location: "경기도 성남시 판교테크노밸리",
    grossFloorArea: "130,000㎡",
    scale: "지하 6층 / 지상 20층 (3개동)",
    managementScope: "스마트 IoT 자동제어 · 데이터 기반 자산운용",
    year: "2024 - 현재",
    description: "AI 및 바이오 유니콘 기업들이 입주한 복합 연구단지로, 스마트 모바일 패스, 자율주행 청소 로봇, 디지털 트윈 관제실이 완비된 첨단 자산입니다.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
    client: "테크 밸리 자산운용사",
    highlights: [
      "자율주행 방역 및 바닥 청소 로봇 6대 상시 운영",
      "입주 임직원 모바일 앱 하나로 빌딩 전체 출입 및 제어",
      "탄소 배출량 22% 감축으로 ESG 평가 A등급 획득"
    ]
  },
  {
    id: "yeouido-parc1-consulting",
    number: "08",
    title: "Yeouido Financial Center",
    titleKo: "여의도 국제금융 파크",
    category: "OFFICE",
    categoryLabel: "오피스 자산",
    serviceType: "AM",
    location: "서울특별시 영등포구 여의도동",
    grossFloorArea: "172,000㎡",
    scale: "지하 6층 / 지상 38층",
    managementScope: "Value-Add 리모델링 · Cap Rate 개선 컨설팅",
    year: "2023 - 2024",
    description: "준공 18년 차 오피스를 대대적으로 리포지셔닝하여 로비 확장, 테라스 라운지 신설, 엘리베이터 고속화를 추진하여 임대료 35% 상승을 이끌어냈습니다.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    client: "외국계 부동산 투자신탁",
    highlights: [
      "공실률 24%에서 1.2%로 대폭 개선",
      "매각 주관 실사를 성공적으로 지원하여 4,200억 엑시트 완료",
      "리모델링 전 과정 무사고 준공"
    ]
  },
  {
    id: "dongtan-logistics-center",
    number: "09",
    title: "Dongtan Central Hub",
    titleKo: "동탄 메가 로지스틱스 허브",
    category: "LOGISTICS",
    categoryLabel: "물류 자산",
    serviceType: "FM",
    location: "경기도 화성시 동탄산업단지",
    grossFloorArea: "210,000㎡",
    scale: "지하 2층 / 지상 6층",
    managementScope: "전기안전관리 · 소방 방재 · 도크 레벨러 정비",
    year: "2022 - 현재",
    description: "국내 굴지의 E-Commerce 전용 풀필먼트 센터로, 24시간 365일 고속 자동화 컨베이어와 화재 조기 진압 설비를 전담 관리하고 있습니다.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    client: "국내 전자상거래 선도기업",
    highlights: [
      "국내 최초 대용량 ESFR 조기진화형 스프링클러 정기 완벽 점검",
      "화물용 엘리베이터 및 수직반송기 고장 정지 시간 0분 기록",
      "대형 트럭 300대 동시 접안 도크 상시 유지보수"
    ]
  }
];
