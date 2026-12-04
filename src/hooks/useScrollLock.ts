import { useEffect } from 'react';
import { useAppSelector } from '@/app/hooks';
import { setScrollLock } from '@/lib/scroll';

/** بيقفل الـ scroll أوتوماتيك لما يكون فيه Preloader أو منيو أو Modal مفتوح */
export function useScrollLock() {
  const introDone = useAppSelector((state) => state.ui.introDone);
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);
  const projectOpen = useAppSelector((state) => state.portfolio.selectedId !== null);

  const shouldLock = !introDone || menuOpen || projectOpen;

  useEffect(() => {
    setScrollLock(shouldLock);
  }, [shouldLock]);
}
