import type { Variants } from 'framer-motion';

/**
 * كل إعدادات الأنيميشن المشتركة في مكان واحد،
 * علشان الحركة تبقى متناسقة في الموقع كله.
 */

/** منحنى ناعم (easeOutQuint) — أساس كل الحركات */
export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** منحنى للستارة والانتقالات الكبيرة */
export const easeInOut: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/** السطر بيطلع من تحت "قناع" — للعناوين الكبيرة */
export const lineUp: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 1, ease } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});
