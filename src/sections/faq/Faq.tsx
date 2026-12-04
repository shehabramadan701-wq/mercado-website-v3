import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Plus } from 'lucide-react';
import { useState } from 'react';
import { useGetFaqsQuery } from '@/api/landingApi';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { site } from '@/config/site';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Faq() {
  const { data: faqs = [], isLoading } = useGetFaqsQuery();
  const [openId, setOpenId] = useState<string | null>('f1');

  return (
    <section id="faq" className="py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="h-fit lg:sticky lg:top-28">
          <SectionHeading eyebrow="أسئلة بتتكرر" title="عندك سؤال؟ أكيد إجابته هنا." highlight="إجابته" />
          <Reveal delay={0.2}>
            <div className="mt-10 rounded-3xl border border-paper/10 bg-ink-800/70 p-6">
              <p className="font-normal">لسه محتار؟</p>
              <p className="mt-1 text-sm text-paper/55">كلّمنا واتساب وهنرد عليك في دقايق.</p>
              <Button
                size="sm"
                className="mt-5"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                icon={<MessageCircle size={16} />}
              >
                كلّمنا واتساب
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-paper/10">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="mt-4 h-20" />)
            : faqs.map((faq, index) => {
                const open = openId === faq.id;
                return (
                  <Reveal key={faq.id} delay={index * 0.05} y={20}>
                    <div className="border-b border-paper/10">
                      <button
                        onClick={() => setOpenId(open ? null : faq.id)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-6 py-6 text-start"
                      >
                        <span
                          className={cn(
                            'text-base font-light transition-colors duration-300 sm:text-lg md:text-xl',
                            open ? 'text-brand-pink' : 'text-paper',
                          )}
                        >
                          {faq.question}
                        </span>
                        <motion.span
                          animate={{ rotate: open ? 135 : 0 }}
                          transition={{ duration: 0.4, ease }}
                          className={cn(
                            'grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300',
                            open ? 'border-brand-pink bg-brand-pink text-white' : 'border-paper/20',
                          )}
                        >
                          <Plus size={18} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pb-6 leading-relaxed text-paper/60">{faq.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
        </div>
      </Container>
    </section>
  );
}
