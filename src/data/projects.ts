import type { Project } from '@/types';

/**
 * الأعمال اللي بتظهر في البورتفوليو.
 * mockup = شكل الرسمة في الغلاف، palette = ألوانها.
 */
export const projects: Project[] = [
  {
    id: 'bunn-coffee',
    title: 'هوية بُن كافيه',
    client: 'بُن كافيه',
    category: 'branding',
    year: 2026,
    summary: 'ريبراند كامل لسلسلة كافيهات بـ 12 فرع.',
    description:
      'بنينا لبُن هوية دافية وبسيطة مستوحاة من حبّة البن ولون التحميص. اشتغلنا على اللوجو، المنيو، الأكواب، الشنط، وواجهات الفروع — وطبعنا كل حاجة عندنا علشان الألوان تفضل متطابقة في كل فرع.',
    deliverables: ['لوجو', 'دليل الهوية', 'منيو', 'أكواب وشنط', 'لافتات الفروع'],
    results: [
      { value: '+40%', label: 'زيادة في المبيعات' },
      { value: '12', label: 'فرع اتغيّر' },
      { value: '6 أسابيع', label: 'من الفكرة للتسليم' },
    ],
    mockup: 'logo',
    tagline: 'بُن',
    palette: { bg: '#2B1A12', accent: '#E9B872', ink: '#FFF4E2' },
  },
  {
    id: 'zafaran-ramadan',
    title: 'حملة رمضان — زعفران',
    client: 'مطاعم زعفران',
    category: 'campaign',
    year: 2026,
    summary: 'حملة رمضانية متكاملة أونلاين وأوفلاين.',
    description:
      'فكرة الحملة كانت "لمّة رمضان": بيلبوردات على الطرق الرئيسية، فيديوهات سوشيال، ومطبوعات داخل الفروع. الحملة اتنشرت في 3 محافظات وبقت تريند على السوشيال في أول أسبوع.',
    deliverables: ['كونسبت الحملة', 'بيلبوردات', 'فيديوهات سوشيال', 'منيو رمضان'],
    results: [
      { value: '3.2M', label: 'مشاهدة' },
      { value: '+65%', label: 'حجوزات الإفطار' },
      { value: '24', label: 'بيلبورد' },
    ],
    mockup: 'billboard',
    tagline: 'لمّة رمضان',
    palette: { bg: '#2E1065', accent: '#FBBF24', ink: '#FDE68A' },
  },
  {
    id: 'pharma-plus',
    title: 'علب فارما بلس',
    client: 'فارما بلس',
    category: 'packaging',
    year: 2025,
    summary: 'تصميم وطباعة 20 ألف علبة لخط منتجات جديد.',
    description:
      'صممنا نظام تغليف واضح ومنظّم لخط منتجات العناية الجديد، مع ألوان بتفرّق بين كل منتج. الطباعة كانت أوفست مع سلوفان مط وسبوت يو في، واتسلّمت في أسبوع واحد.',
    deliverables: ['تصميم العلب', 'طباعة أوفست', 'سبوت يو في', 'ستيكرز'],
    results: [
      { value: '20K', label: 'علبة' },
      { value: '7 أيام', label: 'تسليم' },
      { value: '100%', label: 'مطابقة للبروفة' },
    ],
    mockup: 'box',
    tagline: 'فارما+',
    palette: { bg: '#DFF6FB', accent: '#0EA5E9', ink: '#0B3B4F' },
  },
  {
    id: 'tech-hub-summit',
    title: 'مطبوعات قمة تك هب',
    client: 'تك هب',
    category: 'print',
    year: 2026,
    summary: 'كل مطبوعات مؤتمر تقني لـ 3,000 زائر.',
    description:
      'من البادجات والبوسترات لحد الكتيّب والخلفيات — جهّزنا هوية المؤتمر وطبعنا كل حاجة في 10 أيام، وركّبنا الخلفيات في القاعة ليلة الافتتاح.',
    deliverables: ['بوسترات', 'بادجات', 'كتيّب المؤتمر', 'خلفيات مسرح'],
    results: [
      { value: '3,000', label: 'زائر' },
      { value: '45', label: 'منتج مطبوع' },
      { value: '10 أيام', label: 'تنفيذ' },
    ],
    mockup: 'poster',
    tagline: 'قمة التقنية',
    palette: { bg: '#0F172A', accent: '#22D3EE', ink: '#E0F2FE' },
  },
  {
    id: 'nour-academy',
    title: 'هوية أكاديمية نور',
    client: 'أكاديمية نور',
    category: 'branding',
    year: 2025,
    summary: 'هوية تعليمية مبهجة وكروت ومطبوعات.',
    description:
      'هوية مبهجة لأكاديمية تعليمية للأطفال: لوجو، شخصية كرتونية، كروت شخصية، شهادات، وشنط للطلبة. كل حاجة متصممة علشان تبقى قريبة من الأطفال ومطمّنة للأهالي.',
    deliverables: ['لوجو', 'كروت شخصية', 'شهادات', 'شنط طلبة'],
    results: [
      { value: '+120%', label: 'تسجيل جديد' },
      { value: '5,000', label: 'كارت' },
      { value: '4.9★', label: 'تقييم الأهالي' },
    ],
    mockup: 'cards',
    tagline: 'نور',
    palette: { bg: '#FFF7E6', accent: '#F97316', ink: '#431407' },
  },
  {
    id: 'beauty-lab',
    title: 'حملة سوشيال بيوتي لاب',
    client: 'بيوتي لاب',
    category: 'campaign',
    year: 2026,
    summary: 'إطلاق مجموعة الصيف على السوشيال.',
    description:
      'حملة إطلاق لمجموعة الصيف: تصوير منتجات، ريلز، وإعلانات ممولة مستهدفة. شغلنا مع 15 إنفلونسر وطلعنا محتوى بيتكلم بلغة الجمهور.',
    deliverables: ['تصوير', 'ريلز', 'إعلانات ممولة', 'إنفلونسرز'],
    results: [
      { value: '1.8M', label: 'وصول' },
      { value: '4.2x', label: 'عائد الإعلان' },
      { value: '15', label: 'إنفلونسر' },
    ],
    mockup: 'phone',
    tagline: 'إطلالة الصيف',
    palette: { bg: '#FCE7F3', accent: '#FF2E88', ink: '#500724' },
  },
  {
    id: 'sport-zone',
    title: 'شنط ومطبوعات سبورت زون',
    client: 'سبورت زون',
    category: 'packaging',
    year: 2025,
    summary: 'شنط ورق وتغليف لسلسلة محلات رياضية.',
    description:
      'صممنا شنط ورق قوية بألوان جريئة بتلفت النظر في الشارع، مع تيكيتات وستيكرز وكروت ضمان — كلها بنفس اللغة البصرية.',
    deliverables: ['شنط ورق', 'تيكيتات', 'ستيكرز', 'كروت ضمان'],
    results: [
      { value: '50K', label: 'شنطة' },
      { value: '18', label: 'فرع' },
      { value: '-15%', label: 'تكلفة التغليف' },
    ],
    mockup: 'bag',
    tagline: 'يلا نتحرك',
    palette: { bg: '#111827', accent: '#A3E635', ink: '#F9FAFB' },
  },
  {
    id: 'almada-realestate',
    title: 'لافتات عقارات المدى',
    client: 'عقارات المدى',
    category: 'outdoor',
    year: 2026,
    summary: 'رول أب ولافتات لمعرض عقاري.',
    description:
      'جهزنا جناح عقارات المدى في معرض سيتي سكيب: رول أب، خلفية جناح بعرض 9 متر، وبروشورات للمشاريع. التصميم هادي وفخم يناسب الفئة المستهدفة.',
    deliverables: ['رول أب', 'خلفية جناح', 'بروشورات', 'تركيب'],
    results: [
      { value: '9م', label: 'عرض الخلفية' },
      { value: '+300', label: 'عميل محتمل' },
      { value: '48 ساعة', label: 'تنفيذ وتركيب' },
    ],
    mockup: 'rollup',
    tagline: 'المدى',
    palette: { bg: '#E7E5E4', accent: '#0F766E', ink: '#1C1917' },
  },
];
