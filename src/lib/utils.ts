/** يجمع الكلاسات ويشيل الفاضي منها: cn('a', isActive && 'b') */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

/** 1500 → "1,500" و 1.5 → "1.5" */
export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatPrice = (value: number) => `${formatNumber(value)} ج.م`;
