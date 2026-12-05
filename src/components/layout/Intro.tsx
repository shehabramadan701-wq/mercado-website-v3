import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { finishIntro } from '@/features/ui/uiSlice';

/**
 * 🎬 الانترو:
 * 1. شاشة التحميل (في index.html): العملة بتلف وبتتنطط لحد ما الموقع يجهز
 * 2. أول ما يجهز: العملة بتنزل وتقف على وشها
 * 3. الشاشة الكحلي بتتسحب لليمين كشريط مايل ووراها شريط زيتي وبينك (زي الكارت) وتكشف الموقع
 */
type Phase = 'loading' | 'out' | 'done';

const MIN_LOADER = 1400; // ms: أقل وقت للعملة علشان تتشاف وهي بتتنطط
const MAX_LOADER = 8000; // ms: مهما حصل منستناش أكتر من كده
const SWEEP = 1.05; // ثانية
const SKEW = 20;

declare global {
  interface Window {
    __loader?: { land: () => Promise<void>; leave: () => void };
  }
}

const pageLoaded = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms)));

export function Intro() {
  const dispatch = useAppDispatch();
  const sceneReady = useAppSelector((state) => state.ui.sceneReady);
  const [phase, setPhase] = useState<Phase>('loading');
  const [loaded, setLoaded] = useState(false);

  // مقاسات الشرايط بالبكسل (علشان الشريط الكحلي يغطي الشاشة كلها حتى وهو مايل)
  const train = useMemo(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const skew = Math.tan((SKEW * Math.PI) / 180) * vh * 0.7;
    const margin = skew + vw * 0.08;
    const pink = vw * 0.05;
    const teal = vw * 0.12;
    const gap = vw * 0.025;
    const navy = vw + margin * 2;
    const left = -margin - (pink + gap + teal + gap);
    return { pink, teal, gap, navy, left, distance: vw + skew - left };
  }, []);

  // الصفحة + الخط + أقل وقت للعملة
  useEffect(() => {
    let cancelled = false;
    Promise.all([pageLoaded(), document.fonts?.ready ?? Promise.resolve(), wait(MIN_LOADER - performance.now())]).then(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // جاهزين لما الصفحة تحمّل والعملة الـ 3D تجهز (أو بعد أقصى وقت)
  useEffect(() => {
    if (phase !== 'loading') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let started = false;
    const timeout = setTimeout(() => start(), Math.max(0, MAX_LOADER - performance.now()));
    if ((loaded && sceneReady) || reduced) start();
    function start() {
      if (started) return;
      started = true;
      clearTimeout(timeout);
      if (reduced) {
        window.__loader?.leave();
        dispatch(finishIntro());
        setPhase('done');
        return;
      }
      (window.__loader?.land() ?? Promise.resolve()).then(() => setPhase('out'));
    }
    return () => clearTimeout(timeout);
  }, [loaded, sceneReady, phase, dispatch]);

  // الشرايط بتتسحب وتكشف الموقع
  useEffect(() => {
    if (phase !== 'out') return;
    dispatch(finishIntro());
    // الشريط الكحلي اترسم فوق شاشة التحميل → نشيلها من غير ما حد يلاحظ
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => window.__loader?.leave()));
    const timer = setTimeout(() => setPhase('done'), (SWEEP + 0.1) * 1000);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [phase, dispatch]);

  if (phase !== 'out') return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden>
      {/* القطر: بينك ← زيتي ← كحلي */}
      <motion.div
        className="absolute -inset-y-[20%] flex"
        dir="ltr"
        style={{ left: train.left }}
        initial={{ x: 0 }}
        animate={{ x: train.distance }}
        transition={{ duration: SWEEP, ease: [0.7, 0, 0.25, 1] }}
      >
        <span className="h-full shrink-0 bg-brand-pink" style={{ width: train.pink, transform: `skewX(-${SKEW}deg)` }} />
        <span className="shrink-0" style={{ width: train.gap }} />
        <span className="h-full shrink-0 bg-brand-teal" style={{ width: train.teal, transform: `skewX(-${SKEW}deg)` }} />
        <span className="shrink-0" style={{ width: train.gap }} />
        <span className="h-full shrink-0 bg-[#0B141E]" style={{ width: train.navy, transform: `skewX(-${SKEW}deg)` }} />
      </motion.div>
    </div>
  );
}
