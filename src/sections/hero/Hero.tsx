import { animate, motion, useMotionValue, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useCallback, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { site } from '@/config/site';
import { Highlight } from '@/lib/highlight';
import { scrollToSection } from '@/lib/scroll';
import { cn } from '@/lib/utils';
import { Hero3D } from '@/sections/hero/Hero3D';

const [pinkSide, tealSide] = site.hero.sides;

/**
 * الـ Hero: الشاشة بتثبت شوية، ووانت نازل العملة بتتقلب من الوش البينك (دعاية وتسويق)
 * للوش الزيتي (طباعة) — والكلام والخلفية بيتقلبوا معاها.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const intro = useMotionValue(0);

  const startIntro = useCallback(() => {
    animate(intro, 1, { duration: 1.9, ease: 'linear' });
  }, [intro]);

  // الخلفية: توهّج بينك بيطفي وزيتي بينوّر
  const pinkGlow = useTransform(scrollYProgress, [0.2, 0.65], [1, 0.25]);
  const tealGlow = useTransform(scrollYProgress, [0.2, 0.65], [0.25, 1]);

  return (
    <section ref={sectionRef} id="top" className="relative h-[210vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* خلفية بلونين (gradients ثابتة = خفيفة جداً) */}
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_28%_45%,rgba(236,41,135,0.30),transparent_70%)]" style={{ opacity: pinkGlow }} />
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_28%_45%,rgba(20,150,162,0.30),transparent_70%)]" style={{ opacity: tealGlow }} />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_85%_90%,rgba(20,150,162,0.12),transparent_70%)]" />

        {/* شرايط مايلة زي كارت الشركة (ثابتة = مفيش أي تقل) */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-[58%] overflow-hidden md:inset-y-0 md:left-0 md:right-auto md:h-full md:w-[58%]">
          <span className="absolute -left-[12%] -top-[20%] h-[140%] w-[26%] -skew-x-[24deg] bg-[#132235]" />
          <span className="absolute left-[9%] -top-[20%] h-[140%] w-[7%] -skew-x-[24deg] bg-brand-teal/35" />
          <span className="absolute left-[18%] -top-[20%] h-[140%] w-[3.5%] -skew-x-[24deg] bg-brand-pink/40" />
        </div>

        <Hero3D progress={scrollYProgress} intro={intro} onReady={startIntro} />

        <Container className="relative flex h-full items-end pb-16 md:items-center md:pb-0">
          <div className="w-full max-w-[33rem]">
            <motion.p
              dir="ltr"
              className="text-end text-[10px] font-medium tracking-[0.2em] text-paper/55 sm:text-[11px] sm:tracking-[0.3em]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {site.hero.eyebrow}
            </motion.p>

            {/* الكلام بيتقلب زي العملة */}
            <div className="relative mt-5 h-[9.5rem] sm:h-[11rem] lg:h-[12.5rem]" style={{ perspective: 900 }}>
              <Side side={pinkSide} progress={scrollYProgress} first />
              <Side side={tealSide} progress={scrollYProgress} />
            </div>

            <motion.div
              className="mt-6 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
            >
              <Button icon={<ArrowLeft size={17} />} onClick={() => scrollToSection('contact')}>
                {site.hero.primaryCta}
              </Button>
              <Button variant="outline" onClick={() => scrollToSection('work')}>
                {site.hero.secondaryCta}
              </Button>
            </motion.div>

            <SideSwitch progress={scrollYProgress} />
          </div>
        </Container>
      </div>
    </section>
  );
}

type SideContent = (typeof site.hero.sides)[number];

function Side({ side, progress, first = false }: { side: SideContent; progress: MotionValue<number>; first?: boolean }) {
  // الوش الأول بيتقلب لفوق ويختفي، والتاني بيتقلب من تحت ويظهر
  const opacity = useTransform(progress, first ? [0.26, 0.38] : [0.46, 0.58], first ? [1, 0] : [0, 1]);
  const rotateX = useTransform(progress, first ? [0.24, 0.4] : [0.44, 0.6], first ? [0, -75] : [75, 0]);
  const y = useTransform(progress, first ? [0.24, 0.4] : [0.44, 0.6], first ? [0, -30] : [30, 0]);
  const tone = side.tone === 'pink' ? 'text-brand-pink' : 'text-brand-teal';
  const Heading = first ? 'h1' : 'p';

  return (
    <motion.div
      className="absolute inset-x-0 top-0 origin-bottom backface-hidden"
      style={{ opacity, rotateX, y }}
      aria-hidden={!first}
      initial={first ? { opacity: 0, y: 24 } : false}
      animate={first ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, delay: 0.45 }}
    >
      <Heading className="text-[2.3rem] font-extralight leading-[1.25] sm:text-5xl lg:text-[3.5rem]">
        {side.title.map((line) => (
          <span key={line} className="block">
            <Highlight text={line} className={cn('font-normal', tone)} />
          </span>
        ))}
      </Heading>
      <p className="mt-3 max-w-md text-[15px] font-light text-paper/65 sm:text-base">{side.text}</p>
    </motion.div>
  );
}

/** المؤشر اللي تحت: إحنا على أنهي وش */
function SideSwitch({ progress }: { progress: MotionValue<number> }) {
  const tealOn = useTransform(progress, [0.42, 0.5], [0, 1]);
  const pinkOn = useTransform(tealOn, (value) => 1 - value);
  return (
    <div className="mt-9 hidden items-center gap-5 text-xs md:flex">
      <Dot label={pinkSide.label} on={pinkOn} color="bg-brand-pink" />
      <span className="h-px w-10 bg-gradient-to-l from-brand-pink to-brand-teal" />
      <Dot label={tealSide.label} on={tealOn} color="bg-brand-teal" />
      <span className="ms-3 text-paper/35">انزل علشان تقلب العملة</span>
    </div>
  );
}

function Dot({ label, on, color }: { label: string; on: MotionValue<number>; color: string }) {
  const opacity = useTransform(on, [0, 1], [0.4, 1]);
  const scale = useTransform(on, [0, 1], [0.6, 1]);
  return (
    <motion.span className="flex items-center gap-2" style={{ opacity }}>
      <motion.span className={cn('h-2 w-2 rounded-full', color)} style={{ scale }} />
      {label}
    </motion.span>
  );
}
