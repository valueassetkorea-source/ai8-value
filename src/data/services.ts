/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceDetail } from '../types';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "fm",
    number: "01",
    title: "Facility Management",
    titleKo: "시설관리(FM)",
    headline: "선제적 예방정비와 최첨단 기술로 자산의 수명과 안전을 극대화합니다.",
    description: "전기, 기계, 소방, 방재, 영선 등 건축물 핵심 인프라의 24/365 무중단 운영과 법정 안전 기준을 완벽하게 준수합니다.",
    fullDescription: "시설관리(Facility Management)는 부동산 자산의 물리적 수명을 연장하고 운영 리스크를 최소화하는 핵심 서비스입니다. 당사는 수십 년의 노하우를 지닌 공인 엔지니어와 자체 AI 시설 점검 솔루션을 결합하여, 단순 사후 보수가 아닌 '선제적 예방 점검(Preventive Maintenance)' 시스템을 제공합니다.",
    heroImage: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1600&auto=format&fit=crop",
    href: "/services/fm",
    relatedPortfolioCategory: "OFFICE",
    scopeList: [
      "시설운영 총괄",
      "전기 안전관리",
      "기계설비·공조",
      "소방·방재 시스템",
      "승강기 안전관리",
      "에너지관리·절감",
      "법정 정기검사",
      "예방정비(PM)",
      "입주사 민원관리",
      "월간 종합보고",
      "시설물 정밀점검",
      "산업안전보건 관리"
    ],
    forWhom: [
      {
        number: "01",
        target: "프라임급 대형 오피스 빌딩 및 지식산업센터",
        description: "고난도 기계·전기 설비의 무중단 운영 및 엄격한 법정 검사/안전 관리가 필수적인 대형 자산 소유주"
      },
      {
        number: "02",
        target: "복합 쇼핑몰 및 물류센터",
        description: "대규모 유동인구 및 중장비 가동 환경에서 화재 예방, 승강 설비, 공조 에너지 최적화가 필요한 운영사"
      },
      {
        number: "03",
        target: "부동산 펀드(REF) 및 리츠(REITs) 투자 자산",
        description: "자산 실사(Due Diligence)부터 CapEx/OpEx 예산 수립 및 정량적 월간 리포팅을 필요로 하는 전문 자산운용사"
      }
    ],
    ourServices: [
      {
        category: "건축/기계 설비 운영",
        items: [
          "HVAC(냉난방 공조기), 칠러, 보일러, 위생설비 최적 가동 및 24시간 모니터링",
          "공조 필터 세척, 밸브 정기 점검, 수처리 및 급수/배수 펌프 정밀 관리",
          "건물 외벽, 옥상 방수, 크랙 및 구조 안전 정기 점검"
        ]
      },
      {
        category: "전기/통신/방재 안전",
        items: [
          "수배전반, 변압기, 비상발전기 무부하/부하 시운전 및 전기안전관리 대행",
          "소방 스프링클러, 감지기, 유도등, 방화셔터 종합정밀점검 및 즉각 보수",
          "비상상황 자동 연동 비상방송 및 피난 안전 대피 훈련 정례화"
        ]
      },
      {
        category: "에너지 세이빙 & 보고 체계",
        items: [
          "피크전력 제어(BEMS)를 통한 계절별 전기요금 및 에너지 사용량 15% 절감",
          "입주사 불편사항(VOC) 30분 내 응대 체계 및 모바일 접수",
          "매월 사진/데이터 기반 시설물 유지보수 실적 및 예산 집행 보고서 발행"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "현장 정밀 실사",
        description: "도면, 법정 검사 이력, 노후 설비 실태 및 기존 운영 데이터 정밀 진단"
      },
      {
        step: "02",
        title: "운영 계획 수립",
        description: "법정 선임 인력 배치, 예방 정비 스케줄표 및 연간 OpEx/CapEx 예산안 확정"
      },
      {
        step: "03",
        title: "인수인계 및 가동",
        description: "표준 매뉴얼 기반 시설 인수, 계측기 점검, 비상 비상연락망 및 SOP 구축"
      },
      {
        step: "04",
        title: "24/365 통합 운영",
        description: "전문 엔지니어 상주, 일일/주간/월간 점검 및 스마트 순찰 시스템 가동"
      },
      {
        step: "05",
        title: "월간 리포트 & 개선",
        description: "에너지 소비 분석, 보수 이력 DB화 및 차기 비용 절감 방안 정기 제안"
      }
    ]
  },
  {
    id: "pm",
    number: "02",
    title: "Property Management",
    titleKo: "임대·재무관리(PM)",
    headline: "공실률 최소화와 임대 수익 극대화로 자산 가치의 체질을 개선합니다.",
    description: "테넌트 유치 및 계약 갱신, 임대료 청구/수납, 관리비 정산, 연체 관리 및 입주사 관계 관리를 원스톱으로 대행합니다.",
    fullDescription: "부동산 자산관리의 성공은 우량 임차인 유치와 투명한 수지 관리에 달려 있습니다. 밸류에셋코리아의 PM 본부는 자체 네트워크와 전문 시장 분석을 통해 공실 기간을 획기적으로 단축하며, 체계적인 테넌트 릴레이션십(Tenant Relations)으로 재계약률 95% 이상을 달성하고 있습니다.",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    href: "/services/pm",
    relatedPortfolioCategory: "COMMERCIAL",
    scopeList: [
      "임대차 마케팅 및 테넌트 유치",
      "임대차 계약 체결 및 갱신 협상",
      "임대료 및 관리비 부과/수납",
      "관리비 예산 수립 및 실비 정산",
      "미수금 관리 및 법적 조치 대응",
      "입주사 만족도 조사 및 관리",
      "입/퇴거 원상복구 감리",
      "부동산 시장 동향 및 임대료 분석"
    ],
    forWhom: [
      {
        number: "01",
        target: "공실 해소가 시급한 신축 및 리모델링 빌딩",
        description: "주변 권역 시세 분석과 맞춤형 테넌트 믹스(MD) 전략을 통한 신속한 임대율 정상화가 필요한 소유주"
      },
      {
        number: "02",
        target: "다수 임차인을 보유한 오피스/상업용 건물",
        description: "매월 반복되는 복잡한 관리비 부과, 세금계산서 발행, 미수금 회수를 전문적으로 위탁하고자 하는 빌딩주"
      },
      {
        number: "03",
        target: "기관 투자자 소유의 상업용 포트폴리오",
        description: "국제 회계 기준(K-IFRS)에 부합하는 수지 결산 보고서 및 안정적 NOI(순영업소득) 창출을 요구하는 기관"
      }
    ],
    ourServices: [
      {
        category: "임대차 마케팅 (Leasing)",
        items: [
          "권역별(CBD, GBD, YBD 등) 오피스 시장 렌트롤 분석 및 적정 임대료 책정",
          "글로벌/국내 대형 에이전시 협업을 통한 우량 앵커 테넌트 유치",
          "계약 조건 협상(Rent-free, TI 등) 최적화로 소유주 실질 수익 보호"
        ]
      },
      {
        category: "수지 및 회계 관리 (Financial)",
        items: [
          "매월 정확한 관리비 실비 정산 및 전자 세금계산서 자동 발행",
          "임대료/관리비 입금 내역 일일 대사 및 미납 임차인 단계별 독촉 프로토콜",
          "투명한 분기/연간 결산서 제공 및 외부 회계감사 수검 지원"
        ]
      },
      {
        category: "테넌트 릴레이션 (Tenant Relations)",
        items: [
          "입주사 전용 헬프데스크 운영 및 애로사항 즉시 처리",
          "입퇴거 시 인테리어 공사 관리 가이드라인 준수 감독 및 원상복구 정산",
          "계약 만료 6개월 전 선제적 재계약 협상 개시로 공실 리스크 사전 차단"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "자산 현황 및 시장 분석",
        description: "현재 렌트롤, 주변 권역 공실률, 경쟁 빌딩 임대료 및 입주사 분석"
      },
      {
        step: "02",
        title: "임대 전략 & 예산 수립",
        description: "목표 수익률 기반 임대료 테이블, 관리비 단가 산정 및 연간 수지 계획 수립"
      },
      {
        step: "03",
        title: "테넌트 유치 & 계약 체결",
        description: "타깃 임차사 마케팅, 투어 진행, 신용 평가 및 표준 임대차 계약 체결"
      },
      {
        step: "04",
        title: "일상 운영 & 수납 관리",
        description: "매월 임대료/관리비 청구, 수납 확인, 입주사 민원 처리 및 빌딩 규정 준수 관리"
      },
      {
        step: "05",
        title: "재계약 & 가치 제고",
        description: "만료 예정 계약 선제 협상, 임대료 인상 반영 및 자산 가치 극대화"
      }
    ]
  },
  {
    id: "am",
    number: "03",
    title: "Asset Management",
    titleKo: "자산운용 및 투자자문(AM)",
    headline: "부동산 자산의 취득부터 밸류애드, 리파이낸싱, 매각까지 전 생애주기를 설계합니다.",
    description: "Cap Rate 개선, 리모델링 기획, 대출 구조화, 세무/법률 리스크 관리 등 자산 소유자의 최종 투자 수익(IRR)을 극대화합니다.",
    fullDescription: "단순한 유지를 넘어 부동산의 잠재 가치를 발굴하는 종합 자산운용 솔루션입니다. 밸류에셋코리아는 시장 흐름을 꿰뚫어 보는 금융 전문가와 현장 중심의 기술진이 결합하여, 유휴 공간 개발, 친환경 인증(LEED/WELL) 획득, 엑시트(매각) 전략까지 책임집니다.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    href: "/services/am",
    relatedPortfolioCategory: "MIXED-USE",
    scopeList: [
      "자산 실사(Due Diligence) 및 사업 타당성 분석",
      "Value-Add 리모델링 기획 및 공사 총괄",
      "부동산 펀드/리츠 자산 운용 지원",
      "Cap Rate 분석 및 엑시트(Exit) 전략 수립",
      "친환경 인증(LEED, G-SEED) 취득 컨설팅",
      "대출 리파이낸싱(Refinancing) 자문",
      "자산 가치 평가 및 세무/법률 리스크 검토"
    ],
    forWhom: [
      {
        number: "01",
        target: "노후 자산의 가치 상승(Value-Add)을 원하는 소유주",
        description: "외관 리모델링, 로비 현대화, 용도 변경 등을 통해 임대료 인상 및 매각 차익을 실현하고자 하는 투자자"
      },
      {
        number: "02",
        target: "부동산 투자 법인 및 패밀리 오피스",
        description: "체계적인 자산 배분, 취득/매각 타이밍 자문, 포트폴리오 리스크 헤징이 필요한 고액 자산가 그룹"
      },
      {
        number: "03",
        target: "매각(Exit)을 앞둔 펀드/기관 투자자",
        description: "최고가 매각을 위해 렌트롤 정비, 시설 하자 보수 완료, IM(투자설명서) 작성 지원을 원하는 운용사"
      }
    ],
    ourServices: [
      {
        category: "Value-Add 및 리포지셔닝",
        items: [
          "건물 로비, 엘리베이터홀, 유휴 공용부 현대적 리노베이션 기획 및 시공 관리",
          "저수익 공간(지하층, 옥상)을 F&B, 라운지, 공유오피스 등으로 용도 전환",
          "ESG 글로벌 스탠다드 부합을 위한 친환경(LEED 등) 인증 컨설팅"
        ]
      },
      {
        category: "수익률 최적화 및 재무 전략",
        items: [
          "정기 현금흐름(Discounted Cash Flow) 모델링 및 목표 IRR/Yield 관리",
          "금리 변동기에 맞춘 담보대출 차환(Refinancing) 조건 개선 자문",
          "보유세, 종부세, 부가세 등 부동산 관련 세무 리스크 절감 방안 수립"
        ]
      },
      {
        category: "취득 및 매각 자문 (Acquisition & Disposition)",
        items: [
          "매수 대상 부동산의 물리적·법률적·재무적 종합 실사(DD) 총괄",
          "매각 주관사 선정 및 마케팅 전략 수립으로 경쟁 입찰을 통한 매각가 극대화",
          "거래 종결(Closing)까지의 모든 에스크로 및 권리관계 정비 지원"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "자산 정밀 가치평가",
        description: "현 시점 공정가치, 주변 거래사례, 물리적 노후도 및 개선 잠재력 진단"
      },
      {
        step: "02",
        title: "Value-Add 마스터플랜",
        description: "리모델링/MD개편 투자 예산 대비 예상 임대료 상승률 및 회수 기간 시뮬레이션"
      },
      {
        step: "03",
        title: "실행 및 공사 감독",
        description: "인허가 진행, 시공사 선정 및 공정 감리, 공사 중 기존 입주사 피해 최소화"
      },
      {
        step: "04",
        title: "수익률 안정화",
        description: "신규 임대료 안착 및 운영비 절감으로 NOI(순영업소득) 급상승 달성"
      },
      {
        step: "05",
        title: "최적 매각 자문",
        description: "매각 최적 타이밍 분석, 투자자 네트워킹 및 성공적인 엑시트 완료"
      }
    ]
  },
  {
    id: "security",
    number: "04",
    title: "Security & Guard Service",
    titleKo: "보안·경비 솔루션",
    headline: "철저한 출입통제와 품격 있는 안내로 안전하고 신뢰받는 빌딩을 만듭니다.",
    description: "전문 경비지도사의 체계적인 교육을 이수한 보안요원과 지능형 CCTV, 스피드게이트 연동으로 24시간 철통 보안을 유지합니다.",
    fullDescription: "빌딩의 첫인상을 결정짓는 안내 데스크 의전 서비스부터, 고위험 시설의 무인/유인 통합 경비까지 완벽한 보안 시스템을 구축합니다. 최신 AI 영상 분석 기술을 도입하여 사각지대 없는 모니터링을 실현합니다.",
    heroImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1600&auto=format&fit=crop",
    href: "/services/security",
    relatedPortfolioCategory: "OFFICE",
    scopeList: [
      "1층 로비 안내 및 의전 경비",
      "출입통제 시스템(스피드게이트, 카드키)",
      "지하 주차장 입출차 및 유도 관리",
      "24시간 종합상황실 CCTV 모니터링",
      "심야 및 휴일 정기 도보 순찰",
      "화재·침입 등 비상사태 초동 대처",
      "방문객 및 택배/화물 반출입 관리",
      "경비업법 준수 법정 교육 정례화"
    ],
    forWhom: [
      {
        number: "01",
        target: "외국계 기업 및 대기업 사옥",
        description: "글로벌 수준의 의전 서비스와 철저한 보안 규정 준수가 요구되는 본사 사옥"
      },
      {
        number: "02",
        target: "주상복합 및 고급 주거 단지",
        description: "외부인 무단 침입을 철저히 차단하고 입주민 프라이버시를 완벽히 보호해야 하는 단지"
      },
      {
        number: "03",
        target: "대형 물류센터 및 데이터센터",
        description: "고가 화물 반출입 검수 및 24시간 보안 인프라 가동이 필수적인 핵심 기지"
      }
    ],
    ourServices: [
      {
        category: "품격 있는 로비 의전 & 출입통제",
        items: [
          "정규 서비스 교육을 수료한 보안 요원의 고객 친화적 안내",
          "모바일 출입증, 스피드게이트, 방문자 사전 예약 시스템 연동 운영",
          "VIP 방문 시 전담 경호 및 전용 동선 확보 지원"
        ]
      },
      {
        category: "지능형 관제 & 순찰 시스템",
        items: [
          "AI 모션 감지 CCTV를 통한 침입, 쓰러짐, 화재 징후 실시간 자동 경보",
          "NFC 전자 태그 기반 정밀 순찰로 순찰 누락 방지 및 즉각 기록",
          "주차 관제 시스템과 연동한 불법 주차 및 장기 방치 차량 차단"
        ]
      },
      {
        category: "비상 대응 & 교육 훈련",
        items: [
          "소방서, 경찰서 등 유관기관 핫라인 유지 및 비상대응 매뉴얼 상시 숙달",
          "전 대원 심폐소생술(CPR) 및 자동심장충격기(AED) 사용 자격 취득",
          "분기별 소방합동훈련 및 지진/정전 비상 대응 모의훈련 주도"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "보안 취약점 진단",
        description: "건물 동선, 비상구, 사각지대, 출입 인원 패턴 정밀 분석"
      },
      {
        step: "02",
        title: "맞춤형 경비 포메이션",
        description: "로비, 주차장, 방재실 등 거점별 적정 인원 배치 및 근무 수칙 제정"
      },
      {
        step: "03",
        title: "대원 선발 및 직무교육",
        description: "용모단정한 전문 요원 선발, 친절 CS 교육 및 보안 시스템 조작 훈련"
      },
      {
        step: "04",
        title: "24시간 빈틈없는 경비",
        description: "출입자 신원 확인, 순찰, 모니터링 및 실시간 일일 보안일지 기록"
      },
      {
        step: "05",
        title: "지도사 정기 점검",
        description: "공인 경비지도사 월 1회 이상 불시 현장 지도 및 서비스 품질 감사"
      }
    ]
  },
  {
    id: "cleaning",
    number: "05",
    title: "Environmental Cleaning",
    titleKo: "미화·환경관리",
    headline: "친환경 케어와 체계적인 위생 시스템으로 쾌적한 프리미엄 공간을 연출합니다.",
    description: "일상 미화, 대리석 연마/광택, 카펫 샴푸, 외벽 유리창 청소, 방역 소독 등 공간의 청결과 품격을 책임집니다.",
    fullDescription: "미화는 단순히 쓸고 닦는 것을 넘어 자산의 마감재를 보호하고 쾌적한 실내 공기질을 유지하는 전문 환경 관리입니다. 밸류에셋코리아는 친환경 인증 세제와 특수 장비를 활용하여 자산의 내구성을 보존하고 입주사의 건강을 지킵니다.",
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
    href: "/services/cleaning",
    relatedPortfolioCategory: "COMMERCIAL",
    scopeList: [
      "전용부/공용부 일상 미화",
      "외벽 고압 세척 및 유리창 로프 청소",
      "대리석·화강석 연마 광택 및 마감재 코팅",
      "카펫 고온 스팀 세척 및 얼룩 제거",
      "법정 정기 방역 소독 및 해충 방제",
      "친환경 분리수거 및 폐기물 감량 관리",
      "화장실 위생용품 비치 및 악취 제거",
      "새집증후군·공기질 정화 케어"
    ],
    forWhom: [
      {
        number: "01",
        target: "고급 인테리어 마감재를 적용한 프라임 빌딩",
        description: "수입 대리석, 원목, 유리 등 고가 마감재의 손상 없는 전문 특수 클리닝이 필요한 건물"
      },
      {
        number: "02",
        target: "유동인구가 많은 쇼핑몰·병원·호텔",
        description: "24시간 쾌적한 위생 상태와 주기적인 바이러스 방역 소독이 필수적인 다중이용시설"
      },
      {
        number: "03",
        target: "ESG 경영을 실천하는 친환경 빌딩",
        description: "화학물질 배출이 적은 친환경 세제 사용 및 체계적인 쓰레기 자원 재활용을 원하는 기업"
      }
    ],
    ourServices: [
      {
        category: "일상 및 정기 미화 관리",
        items: [
          "새벽 시간대 전용부 쓰레기 수거, 바닥 진공 청소 및 로비/화장실 상시 청결 유지",
          "공용 계단, 엘리베이터 홀, 주차장 습식 바닥 청소차(스크러버) 정기 운용",
          "계절별 건물 외벽 및 고층 유리창 전문 로프 세척 작업"
        ]
      },
      {
        category: "전문 특수 클리닝 (Specialty)",
        items: [
          "이탈리아산 다이아몬드 패드를 이용한 대리석 표면 단차 연마 및 광택 복원",
          "항균 약품을 활용한 오피스 카펫 딥클리닝 및 집먼지진드기 박멸",
          "지하 주차장 에폭시 바닥 유분 제거 및 재도장 전처리 클리닝"
        ]
      },
      {
        category: "방역 소독 & 친환경 ESG",
        items: [
          "감염병 예방법 기준 법정 소독 실시 및 법정 소독증명서 교부",
          "U.S. Green Building Council 권장 친환경 인증(Green Seal) 약품 전면 도입",
          "입주사 텀블러 세척기 구역 관리 및 층별 재활용품 세부 분리수거 시스템 정착"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "마감재 재질 및 면적 실사",
        description: "바닥재, 유리, 벽체 재질 파악 및 오염도, 층별 특성 정밀 분석"
      },
      {
        step: "02",
        title: "미화 표준 매뉴얼 수립",
        description: "구역별 작업 시간표, 친환경 약품 선정 및 특수 장비 투입 계획 수립"
      },
      {
        step: "03",
        title: "직무 교육 및 장비 배치",
        description: "미화 전담 인력 위생/안전 교육, 개인보호구 지급 및 전용 장비 배치"
      },
      {
        step: "04",
        title: "체계적인 일상/특수 청소",
        description: "일일 점검표 기반 정시 미화 작업 및 즉각 오염 발생 시 긴급 출동"
      },
      {
        step: "05",
        title: "청결도 평가 및 정기 피드백",
        description: "ATP 오염도 측정기를 통한 정량적 위생 검증 및 입주사 만족도 조사"
      }
    ]
  },
  {
    id: "consulting",
    number: "06",
    title: "Real Estate Consulting",
    titleKo: "부동산 컨설팅",
    headline: "데이터 기반의 다각도 분석으로 부동산 의사결정의 불확실성을 제거합니다.",
    description: "준공 전 시설 인수 컨설팅, 관리비 최적화 진단, 법률/에너지 규제 대응, 매각 타당성 분석 등 명쾌한 솔루션을 제공합니다.",
    fullDescription: "빌딩의 설계 단계부터 준공, 운영, 리노베이션까지 각 단계마다 발생하는 수많은 기술적·경제적 난제를 해결합니다. 밸류에셋코리아의 전문 컨설턴트들은 100건 이상의 누적 실무 경험을 바탕으로 실현 가능한 최적의 로드맵을 제시합니다.",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop",
    href: "/services/consulting",
    relatedPortfolioCategory: "LOGISTICS",
    scopeList: [
      "준공 전 시설물 인수 인계(Commissioning) 컨설팅",
      "관리비 원가 분석 및 관리비 다이어트 컨설팅",
      "중대재해처벌법 및 산업안전보건 체계 구축",
      "노후 건축물 리모델링 타당성 조사",
      "자산 실사(Due Diligence) 및 엔지니어링 리포트",
      "건축물 에너지 절감 및 탄소중립 로드맵 수립",
      "부동산 관리 업체 선정 및 입찰 대행"
    ],
    forWhom: [
      {
        number: "01",
        target: "신축 건물의 준공을 앞둔 시행사/건축주",
        description: "설계 도면 상의 시설 하자 예방, 시공사 하자 보수 이행 담보, 원활한 준공 인수를 원하는 사업 주체"
      },
      {
        number: "02",
        target: "과도한 관리비로 고통받는 입주자대표회의 / 건물주",
        description: "인건비, 용역비, 에너지 사용량 전수 조사를 통해 투명하고 합리적인 관리비 인하를 원하는 조직"
      },
      {
        number: "03",
        target: "부동산 매입을 검토 중인 금융기관 및 펀드",
        description: "전문적인 엔지니어링 실사(TDD)를 통해 숨겨진 하자 위험과 미래 수선비를 사전에 파악하려는 투자자"
      }
    ],
    ourServices: [
      {
        category: "준공 전 커미셔닝(Commissioning)",
        items: [
          "설계 단계부터 유지관리 용이성(Maintainability) 사전 검토로 불필요한 시공 오류 방지",
          "시운전 전 과정 입회 및 설비 성능 시험성적서 정밀 교차 검증",
          "시공사로부터 완벽한 도면, 예비 부품, 매뉴얼 인수 및 하자 담보 책임 확보"
        ]
      },
      {
        category: "관리비 원가 분석 및 경영 진단",
        items: [
          "기존 FM/경비/미화 도급비 및 직영 인건비의 적정성 벤치마킹 분석",
          "비효율 전력 계약 및 용수 사용 패턴 개선을 통한 공공요금 20% 절감 방안 제시",
          "경쟁 입찰 프로세스 설계로 최우수 용역업체 최저가 계약 유도"
        ]
      },
      {
        category: "안전보건 및 법률 컴플라이언스",
        items: [
          "중대재해처벌법 대응 위험성 평가(Risk Assessment) 및 안전보건 매뉴얼 완비",
          "건축물관리법, 소방법, 전기사업법 등 17개 법정 안전 규제 종합 점검",
          "안전 점검 지적 사항에 대한 단계별 이행 조치 가이드라인 제공"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "의뢰 접수 및 요구사항 정의",
        description: "클라이언트의 목표(비용 절감, 안전 체계, 하자 해결 등) 명확화"
      },
      {
        step: "02",
        title: "데이터 수집 및 현장 진단",
        description: "3개년 수지 결산서, 계약서, 설비 가동 일지 및 현장 정밀 점검"
      },
      {
        step: "03",
        title: "벤치마크 및 시뮬레이션",
        description: "동급 권역 유사 빌딩 데이터베이스 대조 및 개선 효과 정량 모델링"
      },
      {
        step: "04",
        title: "최종 컨설팅 보고서 도출",
        description: "실행 가능한 구체적 Action Item 및 로드맵을 담은 완성형 리포트 보고"
      },
      {
        step: "05",
        title: "사후 이행 지원 및 모니터링",
        description: "입찰 지원, 행정 절차 가이드 및 6개월 후 개선 성과 검증"
      }
    ]
  },
  {
    id: "ai",
    number: "07",
    title: "AI & Smart Building",
    titleKo: "AI·스마트빌딩",
    headline: "인공지능과 IoT 기술로 빌딩 운영을 지능화하고 미래형 자산 가치를 창출합니다.",
    description: "AI 기반 설비 예지 보전, 모바일 순찰 및 하자 사진 자동 인식, 입주사 VOC 감정 분석, 에너지 절감 알고리즘을 적용합니다.",
    fullDescription: "전통적인 부동산 관리에 최신 인공지능(AI)과 디지털 트윈 기술을 융합한 차세대 스마트 FM 플랫폼입니다. 설비 이상 징후를 사전에 감지하여 고장을 방지하고, 방대한 운영 데이터를 자동으로 분석해 최고 수준의 운영 효율을 달성합니다.",
    heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
    href: "/services/ai",
    relatedPortfolioCategory: "SMART-FM",
    scopeList: [
      "AI 설비 예지 보전(Predictive Maintenance)",
      "현장 점검 사진 AI 자동 분류 및 하자 감지",
      "LLM 기반 월간 운영 보고서 원클릭 자동 생성",
      "입주사 VOC 자연어 분석 및 처리 우선순위 지정",
      "기상 예측 연동 스마트 BEMS 에너지 최적화",
      "모바일 스마트 순찰 및 QR/NFC 통합 시스템",
      "사내 업무 매뉴얼 AI 챗봇 검색",
      "스마트 파킹 & 엘리베이터 호출 IoT 연동"
    ],
    forWhom: [
      {
        number: "01",
        target: "스마트 캠퍼스 및 하이테크 오피스",
        description: "최첨단 IT 인프라와 결합하여 입주 임직원에게 최고의 공간 경험을 제공하고자 하는 기업"
      },
      {
        number: "02",
        target: "인력난과 인건비 상승에 대응하려는 빌딩",
        description: "단순 반복 점검 업무를 자동화하고 적은 핵심 인력으로 다수 시설을 고도 관리하려는 자산"
      },
      {
        number: "03",
        target: "ESG 및 탄소 배출 감축이 시급한 자산",
        description: "AI 전력 제어로 온실가스를 획기적으로 줄이고 RE100 및 친환경 인증을 목표로 하는 빌딩"
      }
    ],
    ourServices: [
      {
        category: "AI 점검 & 보고서 자동화",
        items: [
          "기사들이 스마트폰으로 촬영한 계측기·균열 사진을 AI가 자동 판독하여 정상/이상 판정",
          "월간 전력, 수선, 민원 통계를 거대언어모델(LLM)이 분석하여 고품질 보고서 즉시 생성",
          "수만 페이지의 복잡한 설비 매뉴얼을 AI에게 대화형으로 검색하는 'Smart Tech Bot'"
        ]
      },
      {
        category: "스마트 BEMS & 에너지 절감",
        items: [
          "실시간 외기 온도, 습도, 일사량 및 실내 인원 밀집도를 예측해 냉난방 자동 비례 제어",
          "심야 경부하 시간대 축열조 및 배터리 충전을 극대화하는 지능형 피크 컷 알고리즘",
          "층별/입주사별 실시간 에너지 대시보드 제공으로 자발적 절감 유도"
        ]
      },
      {
        category: "IoT 입주사 경험 혁신",
        items: [
          "스마트폰 블루투스(BLE) 기반 비접촉 자동 스피드게이트 통과 및 엘리베이터 자동 호출",
          "모바일 앱으로 회의실 예약, 조명/온도 조절, 방문객 차량 사전 등록",
          "공기질 센서 연동 자동 환기 청정 시스템으로 미세먼지 제로존 유지"
        ]
      }
    ],
    process: [
      {
        step: "01",
        title: "디지털 인프라 진단",
        description: "기존 BMS, 센서, 네트워크 인프라 및 데이터 수집 환경 정밀 분석"
      },
      {
        step: "02",
        title: "IoT 센서 & 게이트웨이 구축",
        description: "핵심 설비(진동, 온도, 전력)에 무선 IoT 센서 설치 및 데이터 연동"
      },
      {
        step: "03",
        title: "AI 알고리즘 학습",
        description: "해당 건물의 3개월 가동 데이터를 학습시켜 정상 운영 패턴 및 이상 임계치 수립"
      },
      {
        step: "04",
        title: "스마트 통합 플랫폼 가동",
        description: "웹/모바일 대시보드 개통, 현장 직원 모바일 앱 배포 및 실시간 이상 감지 개시"
      },
      {
        step: "05",
        title: "지속적 머신러닝 업데이트",
        description: "운영 데이터 축적에 따른 에너지 절감 알고리즘 정밀화 및 지속적 업데이트"
      }
    ]
  }
];
