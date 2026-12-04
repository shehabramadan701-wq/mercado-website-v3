import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TabsProps<T extends string> {
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** لازم يكون مختلف لكل Tabs في الصفحة (علشان حركة البيل) */
  layoutId: string;
  tone?: 'dark' | 'light';
}

/** تابات بـ "بيل" بتتزحلق تحت الاختيار */
export function Tabs<T extends string>({ options, value, onChange, layoutId, tone = 'dark' }: TabsProps<T>) {
  const isDark = tone === 'dark';

  return (
    // على الموبايل التابات بتتسحب بالعرض بدل ما تنزل سطرين
    <div
      role="tablist"
      className={cn(
        'no-scrollbar inline-flex max-w-full shrink-0 gap-1 self-start overflow-x-auto rounded-full border p-1.5 lg:self-auto',
        isDark ? 'border-paper/10 bg-ink-800/80' : 'border-ink/10 bg-ink/5',
      )}
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.id)}
            className={cn(
              'relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 sm:px-5',
              active
                ? isDark
                  ? 'text-white'
                  : 'text-paper'
                : isDark
                  ? 'text-paper/60 hover:text-paper'
                  : 'text-ink/60 hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                className={cn('absolute inset-0 rounded-full', isDark ? 'bg-brand-pink' : 'bg-ink')}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
