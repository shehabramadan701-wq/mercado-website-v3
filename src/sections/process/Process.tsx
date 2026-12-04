import { motion } from 'framer-motion';
import { useGetProcessQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * طريقة الشغل = بلاطات 3D: كل خطوة بتبقى نايمة وبتقوم واقفة لما توصلها.
 * البلاطات بتبدّل بين البينك والزيتي.
 */
export function Process() {
  const { data: steps = [] } = useGetProcessQuery();

  return (
    <section id="process" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="طريقتنا في الشغل" title="من الفكرة للمطبعة في 6 خطوات." highlight="6 خطوات." description="كل خطوة واضحة، وبتعرف إحنا فين في أي وقت." />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {steps.map((step, index) => {
            const pink = index % 2 === 0;
            return (
              <motion.li
                key={step.id}
                className="relative overflow-hidden rounded-3xl border border-paper/10 bg-ink-800 p-6"
                initial={{ opacity: 0, rotateX: 70, y: 40 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease }}
                style={{ transformOrigin: 'bottom center' }}
              >
                <span aria-hidden className={cn('absolute inset-x-0 top-0 h-1', pink ? 'bg-brand-pink' : 'bg-brand-teal')} />
                <div className="flex items-center justify-between">
                  <span className={cn('grid h-11 w-11 place-items-center rounded-2xl', pink ? 'bg-brand-pink/15 text-brand-pink' : 'bg-brand-teal/15 text-brand-teal')}>
                    <Icon name={step.icon} size={20} />
                  </span>
                  <span dir="ltr" className={cn('text-4xl font-extralight', pink ? 'text-brand-pink/40' : 'text-brand-teal/40')}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-normal">
                  {step.title} <span className="ms-1 text-xs font-light text-paper/40">{step.duration}</span>
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-paper/60">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
