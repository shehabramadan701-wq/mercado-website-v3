import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { finishIntro } from '@/features/ui/uiSlice';

/**
 * 🎬 الانترو:
 * 1. شاشة التحميل (في index.html): العملة بتلف وبتتنطط وتحتها شريط تحميل بنسبة من 0 لـ 100%
 *    النسبة ماشية مع التحميل الحقيقي: ملفات الموقع ← الخط ← الصفحة كلها ← العملة الـ 3D
 * 2. أول ما توصل 100%: العملة بتنزل وتقف على وشها
 * 3. الشاشة الكحلي بتتسحب لليمين كشريط مايل ووراها شريط زيتي وبينك (زي الكارت) وتكشف الموقع
 */
type Phase = 'loading' | 'out' | 'done';

const MIN_LOADER = 1200; // ms: أقل وقت (المدة الحقيقية بتتظبط من MIN_MS في index.html)
const MAX_LOADER = 8000; // ms: مهما حصل منستناش أكتر من كده
const SWEEP = 1.05; // ثانية
const SKEW = 20;

declare global {
  interface Window {
    __loader?: {
      progress: (value: number) => void;
      whenFull: () => Promise<void>;
      land: () => Promise<void>;
      leave: () => void;
    };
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

  // الصفحة + الخط + أقل وقت للعملة (وكل مرحلة بتزوّد النسبة)
  useEffect(() => {
    let cancelled = false;
    window.__loader?.progress(60); // ملفات الموقع نزلت و React اشتغل
    const fonts = (document.fonts?.ready ?? Promise.resolve()).then(() => window.__loader?.progress(72));
    const page = pageLoaded().then(() => window.__loader?.progress(85));
    Promise.all([page, fonts, wait(MIN_LOADER - performance.now())]).then(() => {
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
    if (sceneReady) window.__loader?.progress(loaded ? 100 : 92);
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
      // 100% ← العملة تنزل على وشها ← الشرايط تكشف الموقع
      const loader = window.__loader;
      if (!loader) {
        setPhase('out');
        return;
      }
      loader.progress(100);
      loader
        .whenFull()
        .then(() => loader.land())
        .then(() => setPhase('out'));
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
