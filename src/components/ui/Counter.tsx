import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, type CSSProperties } from 'react';
import { ease } from '@/lib/motion';
import { formatNumber } from '@/lib/utils';

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
}

/** رقم بيعد من 0 لحد القيمة أول ما يظهر على الشاشة */
export function Counter({ value, prefix = '', suffix = '', className, style }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = `${prefix}${formatNumber(Math.round(latest))}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix]);

  return (
    <span ref={ref} dir="ltr" className={className} style={style}>
      {prefix}0{suffix}
    </span>
  );
}
