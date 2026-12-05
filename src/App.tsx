import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { Intro } from '@/components/layout/Intro';
import { useScrollLock } from '@/hooks/useScrollLock';
import { HomePage } from '@/pages/HomePage';
import { ProjectModal } from '@/sections/work/ProjectModal';

export default function App() {
  useScrollLock();

  return (
    <>
      <Intro />
      <Navbar />

      <main className="overflow-x-clip">
        <HomePage />
      </main>

      <Footer />
      <WhatsAppButton />
      <ProjectModal />
    </>
  );
}
