import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { scrollToTop } from '@/lib/scroll';

/**
 * زرار "لفوق": عايم تحت على اليمين (قصاد زرار الواتساب)، بيظهر بعد ما تنزل شوية،
 * ودوسة واحدة بتطلعك لأول الصفحة من أي مكان.
 * الدايرة اللي حواليه بتتملي بالبينك والزيتي على قد ما نزلت.
 */
export function ScrollTopButton() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const ringOffset = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useMotionValueEvent(scrollY, 'change', (value) => setVisible(value > 400));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="لأول الصفحة"
          className="group fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-ink-800 text-paper shadow-xl shadow-black/40 transition-colors hover:bg-ink-700"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        >
          {/* دايرة التقدّم */}
          <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
            <defs>
              <linearGradient id="scroll-top-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#EC2987" />
                <stop offset="1" stopColor="#1496A2" />
              </linearGradient>
            </defs>
            <circle cx="28" cy="28" r="26" fill="none" stroke="rgb(var(--paper) / 0.1)" strokeWidth="2" />
            <motion.circle
              cx="28"
              cy="28"
              r="26"
              fill="none"
              stroke="url(#scroll-top-ring)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 1"
              style={{ strokeDashoffset: ringOffset }}
            />
          </svg>
          <ArrowUp size={20} className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
