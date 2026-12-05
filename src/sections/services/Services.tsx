import { motion } from 'framer-motion';
import { useGetServicesQuery } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { serviceCategories } from '@/config/categories';
import { setServiceCategory } from '@/features/services/servicesSlice';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Service, ServiceCategory } from '@/types';

/**
 * الخدمات = وشّين العملة:
 * البينك للدعاية والتسويق، والزيتي للطباعة.
 * الكروت بتدخل بلفّة 3D زي باب بيتفتح (مرة واحدة، من غير حركة مستمرة).
 */
const sides: { id: ServiceCategory; tone: 'pink' | 'teal'; label: string; title: string }[] = [
  { id: 'ads', tone: 'pink', label: 'الوش البينك', title: 'دعاية وتسويق' },
  { id: 'print', tone: 'teal', label: 'الوش الزيتي', title: 'طباعة' },
];

export function Services() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.services.category);
  const { data: services = [], isLoading } = useGetServicesQuery();
  const visibleSides = sides.filter((side) => category === 'all' || side.id === category);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_80%_20%,rgba(236,41,135,0.10),transparent_70%),radial-gradient(ellipse_45%_35%_at_15%_80%,rgba(20,150,162,0.12),transparent_70%)]" />
      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="خدماتنا" title="وشّين لبراند واحد." highlight="وشّين" description="كل اللي براندك محتاجه من الفكرة للمطبوع — في مكان واحد." />
          <Tabs options={serviceCategories} value={category} onChange={(value) => dispatch(setServiceCategory(value))} layoutId="services-tab" />
        </div>

        <div className={cn('mt-14 grid gap-6', visibleSides.length > 1 && 'lg:grid-cols-2')}>
          {visibleSides.map((side) => (
            <div key={side.id}>
              <div className="flex items-center gap-3">
                <span className={cn('grid h-9 w-9 place-items-center rounded-full', side.tone === 'pink' ? 'bg-brand-pink' : 'bg-brand-teal')}>
                  <span className="h-3 w-3 rounded-full bg-white" />
                </span>
                <div>
                  <p className={cn('text-xs', side.tone === 'pink' ? 'text-brand-pink' : 'text-brand-teal')}>{side.label}</p>
                  <h3 className="text-xl font-light">{side.title}</h3>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2" style={{ perspective: 1400 }}>
                {isLoading
                  ? Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-48 bg-ink-700" />)
                  : services
                      .filter((service) => service.category === side.id)
                      .map((service, index) => <ServiceCard key={service.id} service={service} index={index} tone={side.tone} />)}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({ service, index, tone }: { service: Service; index: number; tone: 'pink' | 'teal' }) {
  const pink = tone === 'pink';
  return (
    <motion.article
      className={cn(
        'group relative flex min-h-48 flex-col overflow-hidden rounded-3xl border bg-ink-800 p-6 transition-[transform,border-color] duration-500 hover:-translate-y-1',
        pink ? 'border-brand-pink/20 hover:border-brand-pink/60' : 'border-brand-teal/20 hover:border-brand-teal/60',
      )}
      // دخول: الكارت بيلف من الجنب زي باب (3D) ويستقر
      initial={{ opacity: 0, rotateY: pink ? -70 : 70, x: pink ? 30 : -30 }}
      whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: index * 0.09, ease }}
      style={{ transformOrigin: pink ? 'right center' : 'left center' }}
    >
      {/* توهّج خفيف (gradient مش blur علشان يفضل خفيف) */}
      <span aria-hidden className={cn('absolute -top-20 h-48 w-48 rounded-full', pink ? '-left-16 bg-[radial-gradient(circle,rgba(236,41,135,0.22),transparent_68%)]' : '-right-16 bg-[radial-gradient(circle,rgba(20,150,162,0.22),transparent_68%)]')} />
      <div className="relative flex items-start justify-between">
        <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', pink ? 'bg-brand-pink/15 text-brand-pink' : 'bg-brand-teal/15 text-brand-teal')}>
          <Icon name={service.icon} size={22} />
        </span>
        <span dir="ltr" className="text-xs text-paper/30">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h4 className="relative mt-5 text-lg font-normal">{service.title}</h4>
      <p className="relative mt-2 text-sm font-light leading-relaxed text-paper/60">{service.description}</p>
      <div className="relative mt-auto flex flex-wrap gap-1.5 pt-4">
        {service.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-paper/5 px-2.5 py-1 text-[11px] text-paper/60">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
