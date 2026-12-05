import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { site } from '@/config/site';
import { Highlight } from '@/lib/highlight';
import { scrollToSection } from '@/lib/scroll';
import { cn } from '@/lib/utils';
import { setSceneReady as markSceneReady } from '@/features/ui/uiSlice';
import { Hero3D } from '@/sections/hero/Hero3D';

const [pinkSide, tealSide] = site.hero.sides;

/** إمتى العملة تتقلب: أول ما تنزل شوية بتتقلب لفة كاملة لوحدها (ولو طلعت بترجع) */
const FLIP_AT = 0.3;
const FLIP_BACK_AT = 0.22;

/**
 * الـ Hero: العملة ليها وشّين — بينك (دعاية وتسويق) وزيتي (طباعة).
 * القلبة مش مربوطة بسرعة الـ scroll: بتحصل كاملة في ثانية، فعمرها ما تقف في النص.
 */
export function Hero() {
  const dispatch = useAppDispatch();
  const introDone = useAppSelector((state) => state.ui.introDone);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const intro = useMotionValue(0);
  const flip = useMotionValue(0);
  const [side, setSide] = useState<0 | 1>(0);
  const [sceneReady, setSceneReady] = useState(false);

  // الوش بيتغيّر لما تعدّي نقطة معيّنة (ومسافة صغيرة علشان ميتقلبش رايح جاي)
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (side === 0 && value > FLIP_AT) setSide(1);
    else if (side === 1 && value < FLIP_BACK_AT) setSide(0);
  });

  // القلبة نفسها: لفة كاملة ناعمة
  useEffect(() => {
    const controls = animate(flip, side, { duration: 1.05, ease: [0.65, 0, 0.25, 1] });
    return () => controls.stop();
  }, [side, flip]);

  // العملة بتدخل بعد الانترو (ولما الـ 3D يجهز)
  useEffect(() => {
    if (!introDone || !sceneReady) return;
    const controls = animate(intro, 1, { duration: 1.6, ease: 'linear' });
    return () => controls.stop();
  }, [introDone, sceneReady, intro]);

  // العملة الـ 3D جهزت → شاشة التحميل تقدر تخلص
  const onReady = useCallback(() => {
    setSceneReady(true);
    dispatch(markSceneReady());
  }, [dispatch]);

  // الخلفية بتتلوّن مع القلبة
  const pinkGlow = useTransform(flip, [0, 1], [1, 0.2]);
  const tealGlow = useTransform(flip, [0, 1], [0.2, 1]);

  return (
    <section ref={sectionRef} id="top" className="relative h-[165vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_28%_45%,rgba(236,41,135,0.30),transparent_70%)]" style={{ opacity: pinkGlow }} />
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_28%_45%,rgba(20,150,162,0.34),transparent_70%)]" style={{ opacity: tealGlow }} />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_85%_90%,rgba(20,150,162,0.12),transparent_70%)]" />

        {/* شرايط مايلة زي كارت الشركة (ثابتة = مفيش أي تقل) */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-[58%] overflow-hidden md:inset-y-0 md:left-0 md:right-auto md:h-full md:w-[58%]">
          <span className="absolute -left-[12%] -top-[20%] h-[140%] w-[26%] -skew-x-[24deg] bg-[#132235]" />
          <span className="absolute left-[9%] -top-[20%] h-[140%] w-[7%] -skew-x-[24deg] bg-brand-teal/35" />
          <span className="absolute left-[18%] -top-[20%] h-[140%] w-[3.5%] -skew-x-[24deg] bg-brand-pink/40" />
        </div>

        <Hero3D progress={scrollYProgress} intro={intro} flip={flip} onReady={onReady} />

        <Container className="relative flex h-full items-end pb-16 md:items-center md:pb-0">
          <motion.div
            className="w-full max-w-[33rem]"
            initial="hidden"
            animate={introDone ? 'show' : 'hidden'}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            <motion.p
              dir="ltr"
              className="text-end text-[10px] font-medium tracking-[0.2em] text-paper/55 sm:text-[11px] sm:tracking-[0.3em]"
              variants={fadeUp}
            >
              {site.hero.eyebrow}
            </motion.p>

            {/* الكلام بيتقلب مع العملة */}
            <motion.div variants={fadeUp} className="relative mt-5 h-[9.5rem] sm:h-[11rem] lg:h-[12.5rem]" style={{ perspective: 900 }}>
              <Side side={pinkSide} flip={flip} first />
              <Side side={tealSide} flip={flip} />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
              <Button icon={<ArrowLeft size={17} />} onClick={() => scrollToSection('contact')}>
                {site.hero.primaryCta}
              </Button>
              <Button variant="outline" onClick={() => scrollToSection('work')}>
                {site.hero.secondaryCta}
              </Button>
            </motion.div>

            <motion.div variants={fadeUp}>
              <SideSwitch flip={flip} />
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

type SideContent = (typeof site.hero.sides)[number];

function Side({ side, flip, first = false }: { side: SideContent; flip: MotionValue<number>; first?: boolean }) {
  // الوش الأول بيتقلب لفوق ويختفي، والتاني بيتقلب من تحت ويظهر
  const opacity = useTransform(flip, first ? [0, 0.45] : [0.55, 1], first ? [1, 0] : [0, 1]);
  const rotateX = useTransform(flip, first ? [0, 0.5] : [0.5, 1], first ? [0, -80] : [80, 0]);
  const y = useTransform(flip, first ? [0, 0.5] : [0.5, 1], first ? [0, -24] : [24, 0]);
  const tone = side.tone === 'pink' ? 'text-brand-pink' : 'text-brand-teal';
  const Heading = first ? 'h1' : 'p';

  return (
    <motion.div className="absolute inset-x-0 top-0 origin-bottom backface-hidden" style={{ opacity, rotateX, y }} aria-hidden={!first}>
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
function SideSwitch({ flip }: { flip: MotionValue<number> }) {
  const pinkOn = useTransform(flip, (value) => 1 - value);
  return (
    <div className="mt-9 hidden items-center gap-5 text-xs md:flex">
      <Dot label={pinkSide.label} on={pinkOn} color="bg-brand-pink" />
      <span className="h-px w-10 bg-gradient-to-l from-brand-pink to-brand-teal" />
      <Dot label={tealSide.label} on={flip} color="bg-brand-teal" />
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
