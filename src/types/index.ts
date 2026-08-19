/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavDropdownItem {
  title: string;
  titleKo: string;
  href: string;
  description?: string;
  tag?: string;
}

export interface NavItem {
  title: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  titleKo: string;
  headline: string;
  description: string;
  fullDescription: string;
  heroImage: string;
  href: string;
  forWhom: {
    number: string;
    target: string;
    description: string;
  }[];
  ourServices: {
    category: string;
    items: string[];
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  relatedPortfolioCategory: ProjectCategory;
  scopeList: string[];
}

export type ProjectCategory = 
  | 'ALL' 
  | 'OFFICE' 
  | 'COMMERCIAL' 
  | 'LOGISTICS' 
  | 'RESIDENTIAL' 
  | 'MIXED-USE'
  | 'SMART-FM';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  titleKo: string;
  category: ProjectCategory;
  categoryLabel: string;
  serviceType: 'FM' | 'PM' | 'AM' | 'Integrated' | 'Smart FM';
  location: string;
  grossFloorArea: string; // 연면적
  scale: string; // 규모 (예: 지하 6층 / 지상 24층)
  managementScope: string;
  year: string;
  description: string;
  image: string;
  client?: string;
  highlights: string[];
}

export interface HistoryItem {
  year: string;
  items: {
    month?: string;
    content: string;
    isKeyMilestone?: boolean;
  }[];
}

export interface CoreValueItem {
  number: string;
  titleEn: string;
  titleKo: string;
  description: string;
  iconName: string;
}

export interface InquiryFormData {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
  propertyLocation?: string;
  propertyScale?: string;
  privacyAgreed: boolean;
}

export interface RecruitJobItem {
  id: string;
  department: string;
  title: string;
  careerType: '신입' | '경력' | '경력무관';
  employmentType: '정규직' | '계약직';
  location: string;
  responsibilities: string[];
  qualifications: string[];
  preferred: string[];
  deadline: string;
}
