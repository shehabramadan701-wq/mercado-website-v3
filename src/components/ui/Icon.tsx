import type { LucideProps } from 'lucide-react';
import { icons, type IconName } from '@/lib/icons';

/** <Icon name="printer" /> — بيرسم الأيقونة من اسمها */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component {...props} />;
}
