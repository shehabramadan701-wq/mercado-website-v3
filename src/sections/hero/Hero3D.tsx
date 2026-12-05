import type { MotionValue } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { LogoMark } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';

interface Hero3DProps {
  progress: MotionValue<number>;
  intro: MotionValue<number>;
  flip: MotionValue<number>;
  onReady: () => void;
}

/**
 * الـ Canvas بتاع العملة الـ 3D.
 * ملف three.js بيتحمّل بعد ما الصفحة تظهر (مش بيأخّر فتح الموقع)،
 * ولو الجهاز مش بيدعم 3D بيظهر اللوجو عادي.
 */
export function Hero3D({ progress, intro, flip, onReady }: Hero3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    import('@/hero3d/scene')
      .then(({ HeroScene }) => {
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        const scene = new HeroScene(canvas);
        scene.setProgress(progress.get());
        scene.setIntro(intro.get());
        scene.setFlip(flip.get());
        const observer = new ResizeObserver(() => scene.resize());
        observer.observe(canvas);
        cleanups.push(
          progress.on('change', (value) => scene.setProgress(value)),
          intro.on('change', (value) => scene.setIntro(value)),
          flip.on('change', (value) => scene.setFlip(value)),
          () => observer.disconnect(),
          () => scene.dispose(),
        );
        setState('ready');
        onReady();
      })
      .catch(() => {
        if (cancelled) return;
        setState('failed');
        onReady();
      });

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [progress, intro, flip, onReady]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn('absolute inset-0 h-full w-full transition-opacity duration-700', state === 'ready' ? 'opacity-100' : 'opacity-0')}
      />
      {state === 'failed' && (
        <div className="absolute inset-0 grid place-items-center md:justify-start md:ps-[14%]">
          <LogoMark className="w-44 md:w-64" />
        </div>
      )}
    </>
  );
}
