import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SplitText } from '@/components/ui/SplitText';
import { site } from '@/config/site';
import { ContactForm } from '@/sections/contact/ContactForm';

// أي خانة فاضية في site.ts مش هتظهر
const contactItems = [
  { icon: Phone, label: 'اتصل بينا', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}`, ltr: true },
  { icon: Phone, label: 'رقم تاني', value: site.phone2, href: `tel:${site.phone2.replace(/\s/g, '')}`, ltr: true },
  { icon: MessageCircle, label: 'واتساب', value: 'ابعتلنا رسالة', href: `https://wa.me/${site.whatsapp}` },
  { icon: Globe, label: 'الموقع', value: site.website, href: `https://${site.website}`, ltr: true, wide: true },
  { icon: Mail, label: 'الإيميل', value: site.email, href: `mailto:${site.email}`, wide: true },
  { icon: MapPin, label: 'العنوان', value: site.address },
  { icon: Clock, label: 'مواعيد العمل', value: site.hours },
].filter((item) => item.value);

export function Contact() {
  return (
    <section id="contact" className="relative py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-paper/10 bg-ink-800 p-6 sm:p-10 md:rounded-[3rem] md:p-14">
          <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-pink/10 blur-[110px]" />
          <div aria-hidden className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-teal/10 blur-[110px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2.5 text-xs font-medium text-brand-teal sm:text-[13px]">
                  <span className="h-px w-7 bg-brand-teal" />
                  تواصل معانا
                </span>
              </Reveal>
              <h2 className="mt-4 text-[2rem] font-extralight leading-[1.3] sm:text-4xl lg:text-[2.9rem]">
                <SplitText text="احكيلنا عن مشروعك." highlight="مشروعك." highlightClassName="font-light text-brand-pink" />
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed text-paper/55 sm:text-base">
                  احكيلنا عن مشروعك، وهنرجعلك خلال ساعتين بعرض سعر واضح ومن غير أي التزام.
                </p>
              </Reveal>

              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {contactItems.map((item) => (
                  <ContactItem key={item.label} {...item} />
                ))}
              </ul>

              <div className="mt-8 flex gap-2">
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

            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ContactItem({
  icon: ItemIcon,
  label,
  value,
  href,
  ltr,
  wide,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  ltr?: boolean;
  wide?: boolean;
}) {
  const content = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper/5 text-brand-teal transition-colors duration-300 group-hover:bg-brand-teal group-hover:text-white">
        <ItemIcon size={18} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-paper/45">{label}</span>
        <span dir={ltr ? 'ltr' : undefined} className="block text-sm font-normal">
          {value}
        </span>
      </span>
    </>
  );

  const classes = 'group flex items-center gap-3 rounded-2xl border border-paper/10 p-3 transition-colors hover:border-paper/25';

  return (
    <li className={wide ? 'sm:col-span-2' : undefined}>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={classes}>
          {content}
        </a>
      ) : (
        <div className={classes}>{content}</div>
      )}
    </li>
  );
}
