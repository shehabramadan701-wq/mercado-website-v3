import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const videoSrc = `${import.meta.env.BASE_URL}video/mercado-reel.mp4`;
const posterSrc = `${import.meta.env.BASE_URL}video/mercado-reel-poster.jpg`;

/** الشوريل: الشاشة جاية مايلة في 3D وبتتعدل قدامك وانت نازل */
export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(sectionRef, { margin: '-25%' });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [-22, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && playing) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [inView, playing]);

  return (
    <section ref={sectionRef} id="showreel" className="relative py-24 md:py-32">
      <Container>
        <SectionHeading align="center" eyebrow="شوريل" title="ميركادو في 20 ثانية." highlight="20 ثانية." />
        <div className="mt-14" style={{ perspective: 1600 }}>
          <motion.div className="relative mx-auto max-w-5xl rounded-[1.75rem] bg-duo p-[1.5px] shadow-[0_50px_120px_-40px_rgba(20,150,162,0.45)]" style={{ rotateY, rotateX, scale }}>
            <div className="relative overflow-hidden rounded-[1.7rem] bg-black">
              <video ref={videoRef} src={videoSrc} poster={posterSrc} muted loop playsInline preload="metadata" className="block aspect-video w-full" />
              <button
                onClick={() => setPlaying((value) => !value)}
                className="absolute bottom-4 left-4 flex h-10 items-center gap-2 rounded-full bg-black/60 px-4 text-sm text-white transition-colors hover:bg-brand-pink"
              >
                {playing ? <Pause size={14} className="fill-current" /> : <Play size={14} className="fill-current" />}
                {playing ? 'إيقاف' : 'تشغيل'}
              </button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
