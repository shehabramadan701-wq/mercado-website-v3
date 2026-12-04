import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useGetTestimonialsQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

/**
 * آراء العملاء على منشور 3D (كل وش = رأي).
 * بيلف بالأسهم بس — مفيش حاجة بتلف لوحدها.
 */
export function Testimonials() {
  const { data: testimonials = [] } = useGetTestimonialsQuery();
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(560);
  const stageRef = useRef<HTMLDivElement>(null);
  const count = testimonials.length;

  // عرض الوش على حسب الشاشة
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => setWidth(Math.min(stage.clientWidth, 620)));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const step = count ? 360 / count : 0;
  const radius = count ? Math.round(width / 2 / Math.tan(Math.PI / count)) : 0;
  const go = (direction: 1 | -1) => setIndex((value) => value + direction);
  const active = count ? ((index % count) + count) % count : 0;

  return (
    <section id="testimonials" className="relative overflow-hidden py-24 md:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="آراء العملاء" title="كلامهم أحلى من كلامنا." highlight="كلامهم" />

        <div ref={stageRef} className="relative mx-auto mt-14 h-[19rem] w-full max-w-[620px] sm:h-[16rem]" style={{ perspective: 1600 }}>
          <div
            className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transformStyle: 'preserve-3d', transform: `translateZ(${-radius}px) rotateY(${-index * step}deg)` }}
          >
            {testimonials.map((testimonial, i) => {
              const pink = i % 2 === 0;
              return (
                <figure
                  key={testimonial.id}
                  className={cn(
                    'absolute inset-0 flex flex-col justify-between rounded-3xl border bg-ink-800 p-6 backface-hidden transition-opacity duration-700 sm:p-8',
                    i === active ? 'opacity-100' : 'opacity-20',
                    pink ? 'border-brand-pink/30' : 'border-brand-teal/30',
                  )}
                  style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
                  aria-hidden={i !== active}
                >
                  <blockquote className="text-lg font-extralight leading-relaxed sm:text-xl">
                    <span className={cn('me-1 text-3xl leading-none', pink ? 'text-brand-pink' : 'text-brand-teal')}>”</span>
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className={cn('h-px w-8', pink ? 'bg-brand-pink' : 'bg-brand-teal')} />
                    <span className="font-normal">{testimonial.name}</span>
                    <span className="text-sm text-paper/45">
                      {testimonial.role} · {testimonial.company}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {count > 0 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <ArrowButton label="السابق" onClick={() => go(-1)}>
              <ArrowRight size={18} />
            </ArrowButton>
            <span dir="ltr" className="w-16 text-center text-sm tabular-nums text-paper/45">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <ArrowButton label="التالي" onClick={() => go(1)}>
              <ArrowLeft size={18} />
            </ArrowButton>
          </div>
        )}
      </Container>
    </section>
  );
}

function ArrowButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-paper/15 transition-colors duration-300 hover:border-transparent hover:bg-duo hover:text-white"
    >
      {children}
    </button>
  );
}
