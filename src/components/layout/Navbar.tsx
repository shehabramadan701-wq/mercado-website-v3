import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { site } from '@/config/site';
import { toggleMenu } from '@/features/ui/uiSlice';
import { useActiveSection } from '@/hooks/useActiveSection';
import { ease } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';
import { cn } from '@/lib/utils';

const sectionIds = site.nav.map((item) => item.id);

export function Navbar() {
  const dispatch = useAppDispatch();
  const introDone = useAppSelector((state) => state.ui.introDone);
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);
  const activeSection = useActiveSection(sectionIds);

  // الناف بار بيستخبى وانت نازل وبيظهر وانت طالع
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(current > previous && current > 400);
    setScrolled(current > 40);
  });

  const isVisible = introDone && (!hidden || menuOpen);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -120 }}
        animate={{ y: isVisible ? 0 : -120 }}
        transition={{ duration: 0.6, ease }}
      >
        <Container className="pt-4">
          <nav
            className={cn(
              'flex items-center justify-between rounded-full border py-2.5 pe-2.5 ps-5 transition-all duration-500',
              scrolled || menuOpen
                ? 'border-paper/10 bg-ink/80 shadow-2xl shadow-black/40 backdrop-blur-xl'
                : 'border-transparent bg-transparent',
            )}
          >
            <button onClick={() => scrollToSection('top')} aria-label="الرجوع لأول الصفحة">
              <Logo />
            </button>

            <ul className="hidden items-center gap-1 lg:flex">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      activeSection === item.id ? 'text-paper' : 'text-paper/60 hover:text-paper',
                    )}
                  >
                    {activeSection === item.id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-paper/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className="hidden sm:inline-flex"
                icon={<ArrowLeft size={16} />}
                onClick={() => scrollToSection('contact')}
              >
                اطلب عرض سعر
              </Button>

              <button
                onClick={() => dispatch(toggleMenu())}
                aria-label={menuOpen ? 'قفل المنيو' : 'فتح المنيو'}
                aria-expanded={menuOpen}
                className={cn(
                  'relative grid h-10 w-10 place-items-center rounded-full lg:hidden',
                  menuOpen ? 'bg-brand-pink text-white' : 'bg-paper/10',
                )}
              >
                <motion.span
                  className="absolute h-0.5 w-5 rounded bg-current"
                  animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                />
                <motion.span
                  className="absolute h-0.5 w-5 rounded bg-current"
                  animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                />
              </button>
            </div>
          </nav>
        </Container>
      </motion.header>

      <MobileMenu />
    </>
  );
}
