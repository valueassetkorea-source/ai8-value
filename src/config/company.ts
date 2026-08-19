/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CompanyConfig {
  companyName: string;
  companyNameEnglish: string;
  shortName: string;
  brandSlogan: string;
  brandSloganEnglish: string;
  subSlogan: string;
  ceo: string;
  address: string;
  addressEnglish: string;
  telephone: string;
  fax: string;
  email: string;
  businessNumber: string;
  establishedYear: number;
  managedPropertiesCount: number;
  managedAreaSqm: string;
  specialistCount: number;
  kakaoChannelUrl: string;
  naverMapUrl: string;
  googleMapUrl: string;
  copyright: string;
  socialLinks: {
    blog?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
  };
  officeHours: string;
  parkingInfo: string;
  subwayInfo: string;
}

export const COMPANY_CONFIG: CompanyConfig = {
  companyName: "밸류에셋코리아",
  companyNameEnglish: "VALUE ASSET KOREA INC.",
  shortName: "VALUE ASSET",
  brandSlogan: "Building Value, Managing the Future.",
  brandSloganEnglish: "Building Value, Managing the Future.",
  subSlogan: "공간을 관리하는 것을 넘어 자산의 가치를 높입니다.",
  ceo: "김진우",
  address: "서울특별시 강남구 테헤란로 152 강남파이낸스센터 18층",
  addressEnglish: "18F, Gangnam Finance Center, 152 Teheran-ro, Gangnam-gu, Seoul, Republic of Korea",
  telephone: "02-588-7200",
  fax: "02-588-7201",
  email: "valueassetkorea@gmail.com",
  businessNumber: "214-88-92341",
  establishedYear: 2012,
  managedPropertiesCount: 58,
  managedAreaSqm: "1,250,000㎡+",
  specialistCount: 140,
  kakaoChannelUrl: "https://pf.kakao.com",
  naverMapUrl: "https://map.naver.com/p/search/%EA%B0%95%EB%82%A8%ED%8C%8C%EC%9D%B4%EB%83%85%EC%8A%A4%EC%84%BC%ED%84%B0",
  googleMapUrl: "https://maps.google.com/?q=Gangnam+Finance+Center+Seoul",
  copyright: "© 2026 VALUE ASSET KOREA INC. All rights reserved.",
  socialLinks: {
    blog: "https://blog.naver.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com"
  },
  officeHours: "평일 09:00 - 18:00 (토/일/공휴일 휴무)",
  parkingInfo: "지하 3층 ~ 지하 7층 내방객 주차 2시간 무료 지원",
  subwayInfo: "지하철 2호선 역삼역 2번 출구 지하 직통 연결"
};
