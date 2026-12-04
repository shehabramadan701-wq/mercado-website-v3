import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'dark' | 'outline' | 'light';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  /** لو فيه href الزرار بيبقى لينك <a> */
  href?: string;
  target?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const variants: Record<Variant, string> = {
  primary: 'bg-brand-pink text-white',
  dark: 'bg-ink text-paper',
  outline: 'border border-paper/20 text-paper hover:border-transparent',
  light: 'bg-paper text-ink',
};

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-8 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  href,
  target,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const classes = cn(
    'group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-transform duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {/* لون بيملا الزرار من تحت لفوق مع الـ hover */}
      <span className="absolute inset-0 translate-y-full rounded-full bg-brand-teal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-white">
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:-translate-x-1">{icon}</span>}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={target === '_blank' ? 'noreferrer' : undefined} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}
