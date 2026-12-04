import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { useEffect } from 'react';
import { useAppDispatch } from '@/app/hooks';
import { finishIntro } from '@/features/ui/uiSlice';
import { useScrollLock } from '@/hooks/useScrollLock';
import { HomePage } from '@/pages/HomePage';
import { ProjectModal } from '@/sections/work/ProjectModal';

export default function App() {
  const dispatch = useAppDispatch();
  // مفيش شاشة تحميل: الصفحة بتظهر على طول والعملة الـ 3D بتدخل لما تجهز
  useEffect(() => {
    dispatch(finishIntro());
  }, [dispatch]);
  useScrollLock();

  return (
    <>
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
