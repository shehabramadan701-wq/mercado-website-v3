import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Phone } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/config/site';
import { closeMenu } from '@/features/ui/uiSlice';
import { ease } from '@/lib/motion';
import { scrollToSection, setScrollLock } from '@/lib/scroll';

/** منيو الموبايل: كارت صغير بينزل تحت الناف بار */
export function MobileMenu() {
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);

  const goTo = (id: string) => {
    dispatch(closeMenu());
    setScrollLock(false);
    scrollToSection(id);
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeMenu())}
          />

          <motion.nav
            className="fixed inset-x-4 top-[5.5rem] z-50 origin-top overflow-hidden rounded-3xl border border-paper/10 bg-ink-800 p-3 shadow-2xl shadow-black/50 sm:inset-x-8 lg:hidden"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.35, ease }}
          >
            <ul>
              {site.nav.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 + index * 0.04, ease }}
                >
                  <button
                    onClick={() => goTo(item.id)}
                    className="group flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-start text-lg font-semibold transition-colors hover:bg-paper/5"
                  >
                    {item.label}
                    <ArrowLeft
                      size={18}
                      className="text-paper/30 transition-all group-hover:-translate-x-1 group-hover:text-brand-pink"
                    />
                  </button>
                </motion.li>
              ))}
            </ul>

            <div className="mt-2 border-t border-paper/10 px-2 pb-1 pt-4">
              <Button className="w-full" icon={<ArrowLeft size={16} />} onClick={() => goTo('contact')}>
                اطلب عرض سعر
              </Button>
              <div className="mt-4 flex items-center justify-between gap-3">
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm font-semibold text-paper/80"
                >
                  <Phone size={16} className="text-brand-teal" />
                  <span dir="ltr">{site.phone}</span>
                </a>
                <div className="flex gap-1.5">
                  {site.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="grid h-9 w-9 place-items-center rounded-full bg-paper/5 text-paper/70 transition-colors hover:bg-brand-pink hover:text-white"
                    >
                      <Icon name={social.icon} size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
