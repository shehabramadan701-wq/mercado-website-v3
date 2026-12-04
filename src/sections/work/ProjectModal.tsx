import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X } from 'lucide-react';
import { useEffect } from 'react';
import { useGetProjectsQuery } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { projectCategoryLabel } from '@/config/categories';
import { prefillContact } from '@/features/contact/contactSlice';
import { closeProject } from '@/features/portfolio/portfolioSlice';
import { ease, fadeUp, stagger } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';
import { ProjectCover } from '@/sections/work/ProjectCover';

/** تفاصيل المشروع — الغلاف بيتنقل من الكارت للـ Modal بحركة واحدة (shared layout) */
export function ProjectModal() {
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector((state) => state.portfolio.selectedId);
  const { data: projects = [] } = useGetProjectsQuery();
  const project = projects.find((p) => p.id === selectedId);

  const close = () => dispatch(closeProject());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatch(closeProject());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dispatch]);

  const requestSimilar = () => {
    if (!project) return;
    dispatch(prefillContact({ message: `محتاج مشروع شبه "${project.title}". ممكن نتكلم عن التفاصيل؟` }));
    close();
    setTimeout(() => scrollToSection('contact'), 350);
  };

  return (
    <AnimatePresence>
      {project && (
        <div key="project-modal" className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6">
          <motion.div
            className="absolute inset-0 bg-night/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] bg-ink-800 text-paper md:rounded-[2rem]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <div className="grid md:grid-cols-[1fr_1.1fr]">
              <div className="p-3">
                <motion.div layoutId={`cover-${project.id}`} className="overflow-hidden" style={{ borderRadius: 24 }}>
                  <ProjectCover project={project} />
                </motion.div>
              </div>

              <motion.div
                className="p-6 md:p-10"
                initial="hidden"
                animate="show"
                variants={stagger(0.07, 0.2)}
              >
                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2 text-sm text-paper/60">
                  <span className="rounded-full bg-paper px-3 py-1 font-semibold text-ink">
                    {projectCategoryLabel(project.category)}
                  </span>
                  <span>{project.client}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </motion.div>

                <motion.h3 variants={fadeUp} className="mt-5 text-3xl font-extralight leading-tight md:text-4xl">
                  {project.title}
                </motion.h3>

                <motion.p variants={fadeUp} className="mt-4 leading-relaxed text-paper/70">
                  {project.description}
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-3">
                  {project.results.map((result) => (
                    <div key={result.label} className="rounded-2xl bg-paper/5 p-4">
                      <p dir="auto" className="text-right font-display text-xl font-light md:text-2xl">
                        {result.value}
                      </p>
                      <p className="mt-1 text-xs text-paper/60">{result.label}</p>
                    </div>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp} className="mt-8">
                  <p className="text-sm font-semibold">اللي اشتغلنا عليه</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.deliverables.map((item) => (
                      <span key={item} className="rounded-full border border-paper/15 px-3 py-1.5 text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-10">
                  <Button variant="dark" size="lg" icon={<ArrowLeft size={18} />} onClick={requestSimilar}>
                    عايز مشروع زي ده
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            <motion.button
              onClick={close}
              aria-label="قفل"
              className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ delay: 0.3, duration: 0.4, ease }}
              whileHover={{ rotate: 90 }}
            >
              <X size={20} />
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
