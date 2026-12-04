import { Contact } from '@/sections/contact/Contact';
import { Faq } from '@/sections/faq/Faq';
import { Hero } from '@/sections/hero/Hero';
import { Numbers } from '@/sections/numbers/Numbers';
import { Pricing } from '@/sections/pricing/Pricing';
import { Process } from '@/sections/process/Process';
import { Services } from '@/sections/services/Services';
import { Showreel } from '@/sections/showreel/Showreel';
import { Testimonials } from '@/sections/testimonials/Testimonials';
import { Work } from '@/sections/work/Work';

/** ترتيب أقسام الصفحة — عايز تشيل أو تبدّل سكشن؟ من هنا. */
export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Numbers />
      <Showreel />
      <Work />
      <Process />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
