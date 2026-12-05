import type { IconName } from '@/lib/icons';

/**
 * ⚙️ بيانات الشركة الثابتة ونصوص الأقسام.
 * غيّر الاسم والتليفون والنصوص من هنا وهتتغير في الموقع كله.
 * أي خانة فاضية ('') مش هتظهر في الموقع.
 */
export const site = {
  name: 'ميركادو',
  latinName: 'MERCADO',
  tagline: 'للدعاية والتسويق والطباعة',
  latinTagline: 'FOR ADVERTISING & MARKETING SERVICES',
  /** سطر صغير في الفوتر — امسحه (خليه '') لما تحط بيانات العميل الحقيقية */
  demoNote: 'نسخة عرض: الأعمال والأرقام والآراء تجريبية.',

  phone: '0100 151 8887',
  /** رقم تاني (من كارت الشركة) — خليه '' لو مش عايزه يظهر */
  phone2: '0102 106 3091',
  whatsapp: '201001518887', // من غير + ومن غير مسافات
  website: 'www.mercadoegypt.net',
  email: 'info@mercadoegypt.net',
  address: '',
  hours: '',

  socials: [
    { name: 'Facebook', icon: 'facebook', href: '#' },
    { name: 'Instagram', icon: 'instagram', href: '#' },
    { name: 'LinkedIn', icon: 'linkedin', href: '#' },
    { name: 'YouTube', icon: 'youtube', href: '#' },
  ] satisfies { name: string; icon: IconName; href: string }[],

  /**
   * الـ Hero: العملة ليها وشّين — والكلام بيتقلب معاها.
   * الكلمة اللي بين *نجمتين* بتتلوّن بلون الوش.
   */
  hero: {
    eyebrow: 'YOUR VISION. OUR CREATION.',
    sides: [
      {
        tone: 'pink',
        label: 'دعاية وتسويق',
        title: ['وشّ بيخلّي براندك', '*يتشاف*.'],
        text: 'حملات إعلانية، هوية بصرية، سوشيال ميديا، وموشن جرافيك.',
      },
      {
        tone: 'teal',
        label: 'طباعة',
        title: ['ووشّ بيخلّيه', '*يتلمس*.'],
        text: 'كروت، بوسترات، علب، ولافتات — بجودة تحسّها بإيدك.',
      },
    ],
    primaryCta: 'ابدأ مشروعك',
    secondaryCta: 'شوف شغلنا',
  },

  /** الـ id لازم يكون نفس id السكشن في الصفحة */
  nav: [
    { id: 'services', label: 'خدماتنا' },
    { id: 'work', label: 'أعمالنا' },
    { id: 'process', label: 'طريقتنا' },
    { id: 'pricing', label: 'الأسعار' },
    { id: 'testimonials', label: 'آراء العملاء' },
    { id: 'faq', label: 'أسئلة' },
  ],
};
