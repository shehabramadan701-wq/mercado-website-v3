import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Logo, Wordmark } from '@/components/ui/Logo';
import { useGetServicesQuery } from '@/api/landingApi';
import { site } from '@/config/site';
import { ease } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';

export function Footer() {
  const { data: services = [] } = useGetServicesQuery();

  return (
    <footer className="relative overflow-hidden border-t border-paper/10 pt-20">
      <Container className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-paper/55">
            ميركادو للدعاية والتسويق والطباعة — من أول الفكرة لحد ما براندك يوصل للناس.
          </p>
          <div className="mt-6 flex gap-2">
            {site.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="grid h-11 w-11 place-items-center rounded-full border border-paper/15 text-paper/70 transition-all duration-300 hover:-translate-y-1 hover:border-brand-pink hover:bg-brand-pink hover:text-white"
              >
                <Icon name={social.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="الصفحة">
          {site.nav.map((item) => (
            <li key={item.id}>
              <button onClick={() => scrollToSection(item.id)} className="footer-link">
                {item.label}
              </button>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="خدماتنا">
          {services.slice(0, 6).map((service) => (
            <li key={service.id}>
              <button onClick={() => scrollToSection('services')} className="footer-link">
                {service.title}
              </button>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="تواصل">
          <li>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr" className="footer-link">
              {site.phone}
            </a>
          </li>
          {site.phone2 && (
            <li>
              <a href={`tel:${site.phone2.replace(/\s/g, '')}`} dir="ltr" className="footer-link">
                {site.phone2}
              </a>
            </li>
          )}
          {site.website && (
            <li>
              <a href={`https://${site.website}`} target="_blank" rel="noreferrer" dir="ltr" className="footer-link">
                {site.website}
              </a>
            </li>
          )}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="footer-link">
                {site.email}
              </a>
            </li>
          )}
          {site.address && <li className="text-paper/55">{site.address}</li>}
          {site.hours && <li className="text-paper/55">{site.hours}</li>}
        </FooterColumn>
      </Container>

      {/* الاسم الكبير — بيترسم حرف حرف أول ما يظهر */}
      <motion.div
        className="mx-auto mt-16 max-w-7xl px-5 sm:px-8"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      >
        <InViewWordmark />
      </motion.div>

      {/* مسافة على الشمال علشان زرار الواتساب العايم ميغطيش زرار "لفوق" */}
      <Container className="flex flex-col items-center justify-between gap-4 border-t border-paper/10 pb-24 pt-6 text-sm text-paper/45 sm:flex-row sm:pb-6 sm:pe-24">
        <p>
          © {new Date().getFullYear()} {site.name}. كل الحقوق محفوظة.
          {site.demoNote && <span className="block text-xs text-paper/35 sm:inline sm:ms-3">{site.demoNote}</span>}
        </p>
        <button
          onClick={() => scrollToSection('top')}
          className="group flex items-center gap-2 transition-colors hover:text-paper"
        >
          لفوق
          <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/15 transition-transform duration-300 group-hover:-translate-y-1">
            <ArrowUp size={16} />
          </span>
        </button>
      </Container>
    </footer>
  );
}

/**
 * MERCADO الكبيرة: أول ما توصلها بتنوّر —
 * الحروف بتترسم بتدرّج البينك والزيتي ووراها توهّج خفيف.
 */
function InViewWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div ref={ref} dir="ltr" className="relative">
      <div
        aria-hidden
        className={`absolute -inset-x-[10%] -inset-y-[60%] bg-[radial-gradient(ellipse_50%_50%_at_30%_50%,rgba(236,41,135,0.22),transparent_70%),radial-gradient(ellipse_50%_50%_at_72%_50%,rgba(20,150,162,0.22),transparent_70%)] transition-opacity duration-[1600ms] ${lit ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* الحروف باهتة قبل ما توصل */}
      <Wordmark className="relative w-full text-paper/[0.08]" />
      {lit && (
        <div className="absolute inset-0 drop-shadow-[0_0_14px_rgba(236,41,135,0.35)]">
          <Wordmark draw glow className="w-full" />
        </div>
      )}
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-paper">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}
