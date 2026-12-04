import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useEffect, type CSSProperties } from 'react';
import { useGetQuoteCatalogQuery } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { calculateQuote } from '@/features/quote/calculateQuote';
import { selectProduct, setQuantity, toggleOption } from '@/features/quote/quoteSlice';
import { cn, formatNumber, formatPrice } from '@/lib/utils';
import { QuoteSummary } from '@/sections/pricing/QuoteSummary';

/** حاسبة الأسعار: الاختيارات في Redux (quoteSlice) والحساب في calculateQuote */
export function Pricing() {
  const dispatch = useAppDispatch();
  const quote = useAppSelector((state) => state.quote);
  const { data: catalog, isLoading } = useGetQuoteCatalogQuery();

  // أول ما الأسعار توصل، اختار أول منتج
  useEffect(() => {
    if (catalog && !quote.productId) dispatch(selectProduct(catalog.products[0]));
  }, [catalog, quote.productId, dispatch]);

  const product = catalog?.products.find((p) => p.id === quote.productId);
  const selectedOptions = catalog?.options.filter((o) => quote.options.includes(o.id)) ?? [];
  const result =
    catalog && product
      ? calculateQuote({ product, quantity: quote.quantity, options: selectedOptions, discounts: catalog.discounts })
      : null;

  const fill = product ? ((quote.quantity - product.minQty) / (product.maxQty - product.minQty)) * 100 : 0;

  return (
    <section id="pricing" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute left-1/2 top-1/3 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand-teal/10 blur-[140px]" />

      <Container className="relative">
        <SectionHeading
          align="center"
          eyebrow="احسب بنفسك"
          title="اعرف تكلفة مطبوعاتك في ثواني"
          highlight="في ثواني"
          description="اختار المنتج والكمية والإضافات، والسعر هيتحسب قدامك على طول. ولو عجبك ابعتلنا الطلب بضغطة."
        />

        {isLoading || !catalog || !product || !result ? (
          <div className="mt-14 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            <Skeleton className="h-[36rem]" />
            <Skeleton className="h-[28rem]" />
          </div>
        ) : (
          <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1.45fr_1fr]">
            <Reveal className="rounded-[2rem] border border-paper/10 bg-ink-800/70 p-6 backdrop-blur md:p-9">
              {/* 1. المنتج */}
              <StepLabel number="01" title="اختار المنتج" />
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {catalog.products.map((item) => {
                  const active = item.id === product.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => dispatch(selectProduct(item))}
                      className={cn(
                        'relative rounded-2xl border p-4 text-start transition-all duration-300',
                        active
                          ? 'border-brand-pink bg-brand-pink/10'
                          : 'border-paper/10 hover:border-paper/30 hover:bg-paper/5',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="product-check"
                          className="absolute left-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-brand-pink text-white"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        >
                          <Check size={14} strokeWidth={3} />
                        </motion.span>
                      )}
                      <Icon name={item.icon} size={24} className={active ? 'text-brand-pink' : 'text-paper/70'} />
                      <p className="mt-3 text-sm font-normal">{item.name}</p>
                      <p className="mt-1 text-xs text-paper/50">
                        من {formatPrice(item.unitPrice)} / {item.unit}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* 2. الكمية */}
              <div className="mt-10 flex items-end justify-between gap-4">
                <StepLabel number="02" title="الكمية" />
                <p className="font-display text-3xl font-extralight">
                  <span dir="ltr">{formatNumber(quote.quantity)}</span>{' '}
                  <span className="text-base font-medium text-paper/50">{product.unit}</span>
                </p>
              </div>
              <input
                type="range"
                aria-label="الكمية"
                min={product.minQty}
                max={product.maxQty}
                step={product.step}
                value={quote.quantity}
                onChange={(event) => dispatch(setQuantity(Number(event.target.value)))}
                className="range mt-6"
                style={{ '--fill': `${fill}%` } as CSSProperties}
              />
              <div className="mt-5 flex flex-wrap gap-2">
                {product.presets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => dispatch(setQuantity(preset))}
                    className={cn(
                      'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors',
                      quote.quantity === preset
                        ? 'border-paper bg-paper text-ink'
                        : 'border-paper/15 text-paper/70 hover:border-paper/40',
                    )}
                  >
                    <span dir="ltr">{formatNumber(preset)}</span>
                  </button>
                ))}
              </div>

              {/* 3. الإضافات */}
              <StepLabel number="03" title="إضافات" className="mt-10" />
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {catalog.options.map((option) => {
                  const active = quote.options.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onClick={() => dispatch(toggleOption(option.id))}
                      aria-pressed={active}
                      className={cn(
                        'flex flex-col rounded-2xl border p-4 text-start transition-all duration-300',
                        active ? 'border-brand-teal bg-brand-teal/10' : 'border-paper/10 hover:border-paper/30',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <Icon name={option.icon} size={20} className={active ? 'text-brand-teal' : 'text-paper/60'} />
                        {/* سويتش صغير */}
                        <span
                          className={cn(
                            'flex h-5 w-9 items-center rounded-full p-0.5 transition-colors',
                            active ? 'bg-brand-teal' : 'bg-paper/15',
                          )}
                        >
                          <motion.span
                            layout
                            className={cn('h-4 w-4 rounded-full bg-paper', active ? 'me-auto' : 'ms-auto')}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-normal">{option.label}</p>
                      <p className="mt-1 text-xs text-paper/50">{option.description}</p>
                      <p className="mt-2 text-xs font-semibold text-paper/80">
                        <span dir="ltr">+{option.type === 'percent' ? `${option.value}%` : formatNumber(option.value)}</span>
                        {option.type === 'flat' && ' ج.م'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <QuoteSummary product={product} quantity={quote.quantity} options={selectedOptions} result={result} />
          </div>
        )}
      </Container>
    </section>
  );
}

function StepLabel({ number, title, className }: { number: string; title: string; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 text-lg font-light', className)}>
      <span dir="ltr" className="font-display text-sm text-brand-pink">
        {number}
      </span>
      {title}
    </p>
  );
}
