import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch } from '@/app/hooks';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import { finishIntro } from '@/features/ui/uiSlice';

/**
 * 🎬 انترو الموقع (حوالي ثانيتين ونص):
 * 1. العملة بتتقلب في النص و MERCADO بتترسم
 * 2. الشاشة الكحلي بتتسحب لليمين كشريط مايل، ووراها شريط زيتي وشريط بينك (زي الكارت)
 *    — وهي بتتسحب بتكشف الموقع
 *
 * كله transform و opacity (خفيف على أي جهاز)، والـ 3D بيتحمّل في الخلفية في نفس الوقت.
 * دوسة على الشاشة = تخطّي.
 */
type Phase = 'in' | 'out' | 'done';

const HOLD = 1500; // ms قبل ما الشاشة تتسحب
const SWEEP = 1.05; // ثانية
const SKEW = 20; // درجة ميل الشرايط

export function Intro() {
  const dispatch = useAppDispatch();
  const [phase, setPhase] = useState<Phase>('in');

  // مقاسات الشرايط بالبكسل (علشان الشريط الكحلي يغطي الشاشة كلها حتى وهو مايل)
  const train = useMemo(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const skew = Math.tan((SKEW * Math.PI) / 180) * vh * 0.7; // قد إيه الحافة المايلة بتطلع برا
    const margin = skew + vw * 0.08;
    const pink = vw * 0.05;
    const teal = vw * 0.12;
    const gap = vw * 0.025;
    const navy = vw + margin * 2;
    const left = -margin - (pink + gap + teal + gap);
    return { pink, teal, gap, navy, left, distance: vw + skew - left };
  }, []);

  // اللي مفعّل "تقليل الحركة" ميشوفش الانترو
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      dispatch(finishIntro());
      return;
    }
    const timer = setTimeout(() => setPhase('out'), HOLD);
    return () => clearTimeout(timer);
  }, [dispatch]);

  useEffect(() => {
    if (phase !== 'out') return;
    dispatch(finishIntro()); // الموقع يبدأ أنيميشنه وهو بيتكشف
    const timer = setTimeout(() => setPhase('done'), (SWEEP + 0.1) * 1000);
    return () => clearTimeout(timer);
  }, [phase, dispatch]);

  if (phase === 'done') return null;
  const out = phase === 'out';

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" onClick={() => phase === 'in' && setPhase('out')} aria-hidden>
      {/* القطر: بينك ← زيتي ← كحلي (الكحلي هو خلفية الانترو) */}
      <motion.div
        className="absolute -inset-y-[20%] flex"
        dir="ltr"
        style={{ left: train.left }}
        animate={{ x: out ? train.distance : 0 }}
        transition={{ duration: SWEEP, ease: [0.7, 0, 0.25, 1] }}
      >
        <span className="h-full shrink-0 bg-brand-pink" style={{ width: train.pink, transform: `skewX(-${SKEW}deg)` }} />
        <span className="shrink-0" style={{ width: train.gap }} />
        <span className="h-full shrink-0 bg-brand-teal" style={{ width: train.teal, transform: `skewX(-${SKEW}deg)` }} />
        <span className="shrink-0" style={{ width: train.gap }} />
        <span className="h-full shrink-0 bg-[#0B141E]" style={{ width: train.navy, transform: `skewX(-${SKEW}deg)` }} />
      </motion.div>

      {/* شرايط صغيرة على الجنب وقت الانترو */}
      <motion.div className="pointer-events-none absolute inset-y-0 left-0 w-[40vw]" animate={{ opacity: out ? 0 : 1 }} transition={{ duration: 0.2 }}>
        <motion.span
          className="absolute -top-[10%] left-[6%] h-[120%] w-[4vw] bg-brand-teal/45"
          initial={{ x: '-30vw', skewX: -SKEW }}
          animate={{ x: 0, skewX: -SKEW }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="absolute -top-[10%] left-[13%] h-[120%] w-[1.6vw] bg-brand-pink/60"
          initial={{ x: '-30vw', skewX: -SKEW }}
          animate={{ x: 0, skewX: -SKEW }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>

      {/* اللوجو */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        animate={out ? { opacity: 0, scale: 0.92 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <div style={{ perspective: 800 }}>
          <motion.div
            initial={{ rotateY: -200, scale: 0.4, opacity: 0 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.34, 1.4, 0.64, 1] }}
          >
            <LogoMark className="w-20 drop-shadow-[0_18px_40px_rgba(236,41,135,0.45)] sm:w-24" />
          </motion.div>
        </div>
        <Wordmark draw delay={0.45} className="mt-6 w-44 text-paper sm:w-56" />
        <motion.p
          dir="ltr"
          className="mt-4 text-[10px] font-medium tracking-[0.35em] text-brand-teal sm:text-[11px]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
        >
          YOUR VISION. OUR CREATION.
        </motion.p>
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-paper/5">
          <motion.div
            className="h-full origin-right bg-gradient-to-l from-brand-pink to-brand-teal"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: HOLD / 1000, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </div>
  );
}
