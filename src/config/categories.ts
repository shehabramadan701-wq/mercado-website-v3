import type { ProjectCategory, ServiceCategory } from '@/types';

/** أسماء التابات (الفلاتر) اللي فوق الخدمات والأعمال */

export const serviceCategories: { id: ServiceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'ads', label: 'دعاية وتسويق' },
  { id: 'print', label: 'طباعة' },
];

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'branding', label: 'براندنج' },
  { id: 'campaign', label: 'حملات' },
  { id: 'print', label: 'مطبوعات' },
  { id: 'packaging', label: 'تغليف' },
  { id: 'outdoor', label: 'إعلانات خارجية' },
];

export const projectCategoryLabel = (id: ProjectCategory) =>
  projectCategories.find((c) => c.id === id)?.label ?? id;
