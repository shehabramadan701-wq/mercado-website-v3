import { cn } from '@/lib/utils';

/** مكان فاضي بينبض لحد ما الداتا توصل من الـ API */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-3xl bg-paper/5', className)} />;
}
