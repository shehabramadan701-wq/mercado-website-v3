import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Gift } from 'lucide-react';
import { useAppDispatch } from '@/app/hooks';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { prefillContact } from '@/features/contact/contactSlice';
import type { calculateQuote } from '@/features/quote/calculateQuote';
import { ease } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';
import { formatNumber, formatPrice } from '@/lib/utils';
import type { PrintProduct, QuoteOption } from '@/types';

interface QuoteSummaryProps {
  product: PrintProduct;
  quantity: number;
  options: QuoteOption[];
  result: ReturnType<typeof calculateQuote>;
}

/** الكارت الأصفر اللي فيه السعر النهائي */
export function QuoteSummary({ product, quantity, options, result }: QuoteSummaryProps) {
  const dispatch = useAppDispatch();

  const sendQuote = () => {
    const extras = options.length ? ` + ${options.map((o) => o.label).join('، ')}` : '';
    dispatch(
      prefillContact({
        service: product.serviceId,
        message: `محتاج ${formatNumber(quantity)} ${product.unit} (${product.name})${extras}. السعر التقريبي من الموقع: ${formatPrice(result.total)}.`,
      }),
    );
    scrollToSection('contact');
  };

  return (
    <Reveal delay={0.1} className="lg:sticky lg:top-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-bl from-brand-pink-deep via-brand-pink-dark to-brand-teal-dark p-7 text-white md:p-9">
        <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-pink/40 blur-[80px]" />
        <div className="halftone absolute -left-10 -top-10 h-56 w-56 rounded-full text-white/15" />

        <p className="relative text-sm font-semibold text-white/75">السعر التقريبي</p>
        <p className="relative mt-2 flex items-baseline gap-2 font-display font-extralight">
          <AnimatedNumber value={result.total} className="text-6xl tabular-nums md:text-7xl" />
          <span className="text-xl">ج.م</span>
        </p>
        <p className="relative mt-2 text-sm text-white/75">
          يعني حوالي <span className="font-bold text-white">{formatPrice(result.perUnit)}</span> لل{product.unit}
        </p>

        <dl className="relative mt-7 space-y-3 border-t border-white/25 pt-6 text-sm">
          <Row label={`طباعة ${formatNumber(quantity)} ${product.unit}`} value={formatPrice(result.base)} />
          {result.extras > 0 && <Row label="الإضافات" value={`+ ${formatPrice(result.extras)}`} />}
          <AnimatePresence>
            {result.discount > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                <Row
                  label={`خصم الكمية (${result.discountPercent}%)`}
                  value={`- ${formatPrice(result.discount)}`}
                  highlight
                />
              </motion.div>
            )}
          </AnimatePresence>
        </dl>

        <AnimatePresence mode="wait">
          {result.nextTier && (
            <motion.p
              key={result.nextTier.percent}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative mt-6 flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm"
            >
              <Gift size={18} className="shrink-0" />
              <span>
                اطبع بـ <b>{formatPrice(result.nextTier.remaining)}</b> كمان وخد خصم{' '}
                <b dir="ltr">{result.nextTier.percent}%</b>
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        <Button variant="dark" size="lg" className="relative mt-7 w-full" icon={<ArrowLeft size={18} />} onClick={sendQuote}>
          اطلب العرض ده
        </Button>
        <p className="relative mt-4 text-center text-xs text-white/70">
          * الأسعار تقريبية وبتتأكد بعد مراجعة التصميم والخامة.
        </p>
      </div>
    </Reveal>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-white/80">{label}</dt>
      <dd className={highlight ? 'rounded-md bg-white/20 px-2 font-bold' : 'font-semibold'}>{value}</dd>
    </div>
  );
}
