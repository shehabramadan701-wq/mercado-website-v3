import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { formatNumber } from '@/lib/utils';

/** رقم بيتحرك بنعومة لما قيمته تتغير (زي السعر في الحاسبة) */
export function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const spring = useSpring(value, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (latest) => formatNumber(Math.round(latest)));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span className={className}>{display}</motion.span>;
}
