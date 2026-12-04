import { motion } from 'framer-motion';
import { lineUp, stagger } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SplitTextProps {
  text: string;
  /** كلمات تتلوّن (لازم تكون موجودة في النص بنفس الشكل) */
  highlight?: string;
  highlightClassName?: string;
  className?: string;
  delay?: number;
}

/**
 * بيقسم النص لكلمات وكل كلمة بتطلع من تحت قناع ورا التانية.
 * (بنقسم بالكلمة مش بالحرف علشان الحروف العربي تفضل متشبكة)
 */
export function SplitText({
  text,
  highlight = '',
  highlightClassName = 'text-brand-pink',
  className,
  delay = 0,
}: SplitTextProps) {
  const highlighted = highlight.split(' ').filter(Boolean);
  const words = text.split(' ');

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10%' }}
      variants={stagger(0.06, delay)}
    >
      {words.map((word, index) => (
        <span key={index}>
          <span className="-mt-[0.2em] inline-block overflow-hidden pb-[0.18em] pt-[0.2em] align-top">
            <motion.span
              variants={lineUp}
              className={cn('inline-block', highlighted.includes(word) && highlightClassName)}
            >
              {word}
            </motion.span>
          </span>{' '}
        </span>
      ))}
    </motion.span>
  );
}
