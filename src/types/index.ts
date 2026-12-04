import type { IconName } from '@/lib/icons';

export type BrandColor = 'pink' | 'teal' | 'gray';

/* ---------- الخدمات ---------- */
export type ServiceCategory = 'ads' | 'print';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  category: ServiceCategory;
  color: BrandColor;
  tags: string[];
}

/* ---------- الأعمال (البورتفوليو) ---------- */
export type ProjectCategory = 'branding' | 'campaign' | 'print' | 'packaging' | 'outdoor';

/** شكل الموك أب اللي بيترسم في غلاف المشروع */
export type MockupType = 'logo' | 'billboard' | 'box' | 'poster' | 'cards' | 'phone' | 'bag' | 'rollup';

export interface Project {
  id: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  description: string;
  deliverables: string[];
  results: { value: string; label: string }[];
  mockup: MockupType;
  /** الكلمة اللي بتظهر على الموك أب */
  tagline: string;
  palette: { bg: string; accent: string; ink: string };
}

/* ---------- باقي أقسام الصفحة ---------- */
export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  duration: string;
  color: BrandColor;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface Client {
  id: string;
  name: string;
  icon: IconName;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

/* ---------- حاسبة الأسعار ---------- */
export interface PrintProduct {
  id: string;
  name: string;
  icon: IconName;
  /** الخدمة المرتبطة (بتتملي أوتوماتيك في فورم التواصل) */
  serviceId: string;
  unit: string;
  unitPrice: number;
  minQty: number;
  maxQty: number;
  step: number;
  defaultQty: number;
  presets: number[];
}

export interface QuoteOption {
  id: string;
  label: string;
  description: string;
  icon: IconName;
  /** percent = نسبة من سعر الطباعة، flat = مبلغ ثابت */
  type: 'percent' | 'flat';
  value: number;
}

export interface QuoteDiscount {
  /** لو سعر الطباعة وصل للرقم ده → خصم بالنسبة دي */
  minTotal: number;
  percent: number;
}

export interface QuoteCatalog {
  products: PrintProduct[];
  options: QuoteOption[];
  discounts: QuoteDiscount[];
}

/* ---------- فورم التواصل ---------- */
export interface ContactForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}
