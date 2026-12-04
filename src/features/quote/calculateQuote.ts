import type { PrintProduct, QuoteDiscount, QuoteOption } from '@/types';

interface QuoteInput {
  product: PrintProduct;
  quantity: number;
  options: QuoteOption[];
  discounts: QuoteDiscount[];
}

/**
 * حساب السعر — دالة عادية (pure) من غير React ولا Redux،
 * فسهل تعدّل المعادلة أو تختبرها لوحدها.
 */
export function calculateQuote({ product, quantity, options, discounts }: QuoteInput) {
  const base = product.unitPrice * quantity;

  const extras = options.reduce(
    (sum, option) => sum + (option.type === 'percent' ? (base * option.value) / 100 : option.value),
    0,
  );

  const sortedTiers = [...discounts].sort((a, b) => a.minTotal - b.minTotal);
  const currentTier = [...sortedTiers].reverse().find((tier) => base >= tier.minTotal);
  const nextTier = sortedTiers.find((tier) => base < tier.minTotal);

  const discountPercent = currentTier?.percent ?? 0;
  const discount = Math.round((base * discountPercent) / 100);
  const total = Math.round(base + extras - discount);

  return {
    base: Math.round(base),
    extras: Math.round(extras),
    discount,
    discountPercent,
    total,
    perUnit: quantity > 0 ? Math.round((total / quantity) * 100) / 100 : 0,
    /** فاضل قد إيه على الخصم الجاي (علشان نشجّع العميل) */
    nextTier: nextTier ? { remaining: Math.ceil(nextTier.minTotal - base), percent: nextTier.percent } : null,
  };
}
