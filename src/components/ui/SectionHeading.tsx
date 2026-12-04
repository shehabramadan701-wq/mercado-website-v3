import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SplitText } from '@/components/ui/SplitText';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** كلمة أو أكتر من العنوان تتلوّن */
  highlight?: string;
  description?: ReactNode;
  align?: 'start' | 'center';
  /** dark = على خلفية غامقة، light = على خلفية فاتحة، brand = على خلفية بينك */
  tone?: 'dark' | 'light' | 'brand';
  /** md = عنوان أصغر درجة */
  size?: 'lg' | 'md';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'start',
  tone = 'dark',
  size = 'lg',
  className,
}: SectionHeadingProps) {
  const styles = tones[tone];

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <span className={cn('inline-flex items-center gap-2.5 text-xs font-medium sm:text-[13px]', styles.eyebrow)}>
          <span className={cn('h-px w-7', styles.dot)} />
          {eyebrow}
        </span>
      </Reveal>

      <h2
        className={cn(
          'mt-4 font-extralight leading-[1.3]',
          size === 'lg' ? 'text-[2rem] sm:text-4xl lg:text-[2.9rem]' : 'text-[1.75rem] sm:text-[2.1rem] lg:text-[2.5rem]',
        )}
      >
        <SplitText
          text={title}
          highlight={highlight}
          highlightClassName={styles.highlight}
        />
      </h2>

      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-4 text-[15px] font-light leading-relaxed sm:text-base',
              styles.description,
              align === 'center' && 'mx-auto max-w-2xl',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const tones = {
  dark: {
    eyebrow: 'text-brand-teal',
    dot: 'bg-brand-teal',
    highlight: 'font-light text-brand-pink',
    description: 'text-paper/55',
  },
  light: {
    eyebrow: 'text-brand-teal',
    dot: 'bg-brand-teal',
    highlight: 'text-brand-pink',
    description: 'text-ink/60',
  },
  brand: {
    eyebrow: 'text-white/85',
    dot: 'bg-white/60',
    highlight: 'text-brand-pink-soft',
    description: 'text-white/80',
  },
};
