import { useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useGetProjectsQuery } from '@/api/landingApi';
import { useAppDispatch } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projectCategoryLabel } from '@/config/categories';
import { openProject } from '@/features/portfolio/portfolioSlice';
import { cn } from '@/lib/utils';
import { ProjectCover } from '@/sections/work/ProjectCover';

/**
 * الأعمال = رزمة كروت 3D: وانت نازل، الكارت اللي فوق بيتشقلب لورا ويكشف اللي تحته.
 * الحركة كلها transform بس (أخف حاجة على المتصفح)، ومن غير re-render مع كل scroll.
 */
const PER_CARD = 55; // vh لكل مشروع

export function Work() {
  const dispatch = useAppDispatch();
  const { data: projects = [] } = useGetProjectsQuery();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const count = projects.length;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });

  const place = (progress: number) => {
    // position = كام كارت اتقلب لحد دلوقتي (رقم عشري)
    const position = Math.min(Math.max(progress * (count - 0.4), 0), count - 1);
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const k = index - position; // موقع الكارت في الرزمة (0 = اللي فوق)
      let transform: string;
      let opacity = 1;
      if (k >= 0) {
        // لسه في الرزمة: كل ما ينزل تحت يصغر ويبعد
        transform = `translate3d(0, ${k * 18}px, ${-k * 60}px) rotateX(${-k * 4}deg)`;
        opacity = k > 3 ? 0 : 1;
      } else {
        // بيتشقلب لورا ويطلع لفوق
        const f = Math.min(-k, 1);
        transform = `translate3d(0, ${-f * 160}px, ${f * 40}px) rotateX(${f * 110}deg)`;
        opacity = 1 - f;
      }
      card.style.transform = transform;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(100 - index);
      card.style.pointerEvents = Math.abs(k) < 0.5 ? 'auto' : 'none';
    });
    setActive(Math.min(count - 1, Math.max(0, Math.round(position))));
  };

  useMotionValueEvent(scrollYProgress, 'change', place);
  useEffect(() => place(scrollYProgress.get()), [count]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = projects[active];

  return (
    <section ref={sectionRef} id="work" className="relative" style={{ height: `calc(100vh + ${Math.max(count, 1) * PER_CARD}vh)` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_30%_55%,rgba(20,150,162,0.14),transparent_70%),radial-gradient(ellipse_35%_45%_at_70%_40%,rgba(236,41,135,0.10),transparent_70%)]" />
        <Container className="relative grid w-full items-center gap-8 pt-16 lg:grid-cols-[1fr_1.1fr] lg:pt-0">
          <div className="order-2 lg:order-1">
            <SectionHeading eyebrow="أعمالنا" title="شغل بنفتخر بيه." highlight="بنفتخر" size="md" className="hidden lg:block" />
            {current && (
              <div key={current.id} className="animate-[fadeUp_0.5s_ease] lg:mt-10">
                <p className="text-xs text-brand-teal">{projectCategoryLabel(current.category)}</p>
                <h3 className="mt-1 text-2xl font-light sm:text-3xl">{current.title}</h3>
                <p className="mt-2 max-w-md text-sm font-light text-paper/60 sm:text-base">{current.summary}</p>
                <button onClick={() => dispatch(openProject(current.id))} className="mt-5 flex items-center gap-2 text-sm text-brand-pink transition-colors hover:text-paper">
                  شوف التفاصيل والنتايج
                  <ArrowLeft size={16} />
                </button>
              </div>
            )}
            <div className="mt-6 flex items-center gap-3 lg:mt-10" dir="ltr">
              <span className="text-sm tabular-nums text-paper/50">
                {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <div className="flex gap-1">
                {projects.map((project, index) => (
                  <span key={project.id} className={cn('h-1 rounded-full transition-all duration-500', index === active ? 'w-6 bg-duo' : 'w-2 bg-paper/15')} />
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="mb-6 text-xs text-paper/40 lg:hidden">أعمالنا — انزل علشان تقلب الكروت</p>
            <div className="relative mx-auto aspect-[4/5] w-[min(68vw,20rem)] lg:w-[22rem]" style={{ perspective: 1200 }}>
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  ref={(element) => (cardRefs.current[index] = element)}
                  className="absolute inset-0 origin-bottom will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <button
                    type="button"
                    onClick={() => dispatch(openProject(project.id))}
                    aria-label={project.title}
                    className="block h-full w-full overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
                  >
                    <ProjectCover project={project} className="h-full" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
