import { motion } from 'framer-motion';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * لوجو ميركادو مرسوم SVG (علشان يفضل حاد في أي مقاس ونقدر نحرّكه).
 * لو العميل بعت ملف اللوجو الأصلي، حطه مكان الرسمة دي.
 */

/* الحروف MERCADO — كل حرف path لوحده علشان نرسمهم واحد ورا التاني */
const letters = [
  'M4 37 V14 Q4 5 13 5 Q17.5 5 20 10 Q22.5 5 27 5 Q36 5 36 14 V37', // M
  'M74 5 H55 Q48 5 48 12 V30 Q48 37 55 37 H74 M48 21 H70', // E
  'M84 37 V12 Q84 5 91 5 H104 Q112 5 112 13 Q112 21 104 21 H84 M101 21 L112 37', // R
  'M150 5 H129 Q122 5 122 12 V30 Q122 37 129 37 H150', // C
  'M158 37 L170.5 8.5 Q173 3 175.5 8.5 L188 37', // A
  'M198 5 V37 H218 Q228 37 228 27 V15 Q228 5 218 5 Z', // D
  'M248 5 H260 Q270 5 270 15 V27 Q270 37 260 37 H248 Q238 37 238 27 V15 Q238 5 248 5 Z', // O
];

/**
 * رسم الخط: طول الخط = 1 (pathLength) والـ dashoffset بيتحرك من 1 لـ 0
 * فالخط بيبان كأنه بيترسم.
 */
const drawn = { strokeDashoffset: 0, opacity: 1 };
const hidden = { strokeDashoffset: 1, opacity: 0 };

interface DrawProps {
  className?: string;
  /** true = بيترسم قدامك (للـ Preloader والفوتر) */
  draw?: boolean;
  delay?: number;
}

/** الكلمة MERCADO */
export function Wordmark({ className, draw = false, delay = 0, glow = false }: DrawProps & { glow?: boolean }) {
  // glow = الحروف بتدرّج بينك ← زيتي (للفوتر)
  const paint = glow ? 'url(#wordmark-glow)' : 'currentColor';
  return (
    <svg viewBox="0 0 274 42" className={cn('h-auto', className)} role="img" aria-label="MERCADO">
      {glow && (
        <defs>
          <linearGradient id="wordmark-glow" x1="0" y1="0" x2="274" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#EC2987" />
            <stop offset="0.5" stopColor="#B04A9F" />
            <stop offset="1" stopColor="#1496A2" />
          </linearGradient>
        </defs>
      )}
      <g fill="none" stroke={paint} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        {letters.map((d, index) => (
          <motion.path
            key={d}
            d={d}
            pathLength={1}
            strokeDasharray="1 1"
            initial={draw ? hidden : false}
            animate={drawn}
            transition={{ duration: 0.7, delay: delay + index * 0.08, ease }}
          />
        ))}
      </g>
      <motion.circle
        cx={20}
        cy={29}
        r={3}
        fill={paint}
        initial={draw ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 12, delay: delay + 0.6 }}
      />
    </svg>
  );
}

/** العلامة: دايرة بينك + حرف M أبيض + نقطة */
export function LogoMark({ className, draw = false, delay = 0 }: DrawProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('h-auto shrink-0', className)} aria-hidden>
      <motion.circle
        cx={50}
        cy={50}
        r={50}
        className="fill-brand-pink"
        initial={draw ? { scale: 0 } : false}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, delay, ease }}
        style={{ transformOrigin: '50px 50px' }}
      />
      <motion.path
        d="M30 70 V44 Q30 32 41 32 Q47 32 50 39 Q53 32 59 32 Q70 32 70 44 V70"
        fill="none"
        stroke="#fff"
        strokeWidth={8.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1 1"
        initial={draw ? hidden : false}
        animate={drawn}
        transition={{ duration: 0.9, delay: delay + 0.45, ease }}
      />
      <motion.circle
        cx={50}
        cy={61}
        r={5.5}
        fill="#fff"
        initial={draw ? { y: -40, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 11, delay: delay + 1.1 }}
      />
    </svg>
  );
}

/** اللوجو كامل (للناف بار) */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="w-9" />
      <Wordmark className="w-[7.5rem]" />
    </span>
  );
}
