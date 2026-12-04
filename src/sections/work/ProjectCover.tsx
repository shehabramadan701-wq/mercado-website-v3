import { Heart, MessageCircle, Send } from 'lucide-react';
import type { CSSProperties } from 'react';
import { projectCategoryLabel } from '@/config/categories';
import { cn } from '@/lib/utils';
import type { MockupType, Project } from '@/types';

/**
 * غلاف المشروع: موك أب مرسوم بـ CSS بألوان المشروع (من غير صور).
 * لو عايز صور حقيقية: حط <img> مكان <Mockup /> وخلاص.
 *
 * المقاسات بوحدة cqw (نسبة من عرض الغلاف) علشان الرسمة تكبر وتصغر مع الكارت.
 */
type Palette = Project['palette'];
type MockupProps = { p: Palette; text: string };

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const { palette } = project;
  const Mockup = mockups[project.mockup];

  return (
    <div
      className={cn('relative aspect-[4/5] w-full overflow-hidden [container-type:inline-size]', className)}
      style={{ background: palette.bg }}
    >
      <div
        className="halftone absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
        style={{ color: palette.accent }}
      />
      <div
        className="absolute -bottom-1/4 -left-1/4 h-3/4 w-3/4 rounded-full opacity-40 blur-3xl"
        style={{ background: palette.accent }}
      />

      <div className="absolute inset-0 grid place-items-center transition-transform duration-700 ease-out group-hover:scale-[1.05]">
        <Mockup p={palette} text={project.tagline} />
      </div>

      <span
        className="absolute right-[5cqw] top-[5cqw] rounded-full px-3 py-1 text-xs font-semibold backdrop-blur"
        style={{ color: palette.ink, background: `${palette.ink}1F` }}
      >
        {projectCategoryLabel(project.category)}
      </span>
    </div>
  );
}

const shadow: CSSProperties = { boxShadow: '0 30px 60px -15px rgba(0,0,0,0.45)' };

function LogoMockup({ p, text }: MockupProps) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="grid h-[48cqw] w-[48cqw] place-items-center rounded-full transition-transform duration-700 group-hover:rotate-[-10deg]"
        style={{ background: p.accent, ...shadow }}
      >
        <span className="font-display text-[17cqw] font-black leading-none" style={{ color: p.bg }}>
          {text}
        </span>
      </div>
      <div className="mt-[7cqw] flex gap-[2cqw]">
        {[p.accent, p.ink, p.bg].map((color) => (
          <span
            key={color}
            className="h-[7cqw] w-[7cqw] rounded-full border-2"
            style={{ background: color, borderColor: p.ink }}
          />
        ))}
      </div>
    </div>
  );
}

function BillboardMockup({ p, text }: MockupProps) {
  return (
    <div className="flex w-[80cqw] flex-col items-center">
      <div
        className="relative aspect-video w-full overflow-hidden rounded-[1.5cqw] border-[1.5cqw] transition-transform duration-700 group-hover:-rotate-2"
        style={{ background: p.accent, borderColor: p.ink, ...shadow }}
      >
        <div className="absolute -bottom-[10cqw] -left-[10cqw] h-[26cqw] w-[26cqw] rounded-full" style={{ background: p.bg }} />
        <div className="absolute bottom-[3cqw] left-[3cqw] h-[7cqw] w-[7cqw] rounded-full" style={{ background: p.accent }} />
        <div className="absolute inset-0 flex flex-col items-start justify-center pe-[6cqw] ps-[6cqw] pb-[6cqw]">
          <span className="font-display text-[8.5cqw] font-black leading-tight" style={{ color: p.bg }}>
            {text}
          </span>
          <span className="mt-[2cqw] h-[1.4cqw] w-[18cqw] rounded-full" style={{ background: p.bg }} />
        </div>
      </div>
      <div className="flex w-1/2 justify-between">
        <span className="h-[22cqw] w-[2.4cqw]" style={{ background: p.ink, opacity: 0.8 }} />
        <span className="h-[22cqw] w-[2.4cqw]" style={{ background: p.ink, opacity: 0.8 }} />
      </div>
    </div>
  );
}

function BoxMockup({ p, text }: MockupProps) {
  return (
    <div className="relative ms-[10cqw] mt-[8cqw] h-[52cqw] w-[38cqw] transition-transform duration-700 group-hover:-rotate-3">
      {/* الوش اللي فوق */}
      <div
        className="absolute bottom-full left-0 h-[7cqw] w-full origin-bottom skew-x-[55deg]"
        style={{ background: p.accent, filter: 'brightness(1.25)' }}
      />
      {/* الجنب */}
      <div
        className="absolute right-full top-0 h-full w-[10cqw] origin-right skew-y-[35deg]"
        style={{ background: p.accent, filter: 'brightness(0.75)' }}
      />
      {/* الوش الأمامي */}
      <div className="absolute inset-0 flex flex-col justify-between p-[4cqw]" style={{ background: p.accent, ...shadow }}>
        <span className="font-display text-[8cqw] font-black" style={{ color: p.bg }}>
          {text}
        </span>
        <div className="space-y-[1.5cqw]">
          <span className="block h-[1.2cqw] w-3/4 rounded-full" style={{ background: p.bg, opacity: 0.7 }} />
          <span className="block h-[1.2cqw] w-1/2 rounded-full" style={{ background: p.bg, opacity: 0.5 }} />
        </div>
        <span className="h-[8cqw] w-full rounded-[1cqw]" style={{ background: p.ink }} />
      </div>
    </div>
  );
}

function PosterMockup({ p, text }: MockupProps) {
  return (
    <div
      className="relative aspect-[3/4] w-[54cqw] -rotate-3 overflow-hidden rounded-[1.5cqw] transition-transform duration-700 group-hover:rotate-0"
      style={{ background: p.ink, ...shadow }}
    >
      <div className="absolute -left-[10cqw] -top-[10cqw] h-[48cqw] w-[48cqw] rounded-full" style={{ background: p.accent }} />
      <div
        className="absolute right-[6cqw] top-[18cqw] h-[16cqw] w-[16cqw] rounded-full border-[2.5cqw]"
        style={{ borderColor: p.bg }}
      />
      <div className="absolute inset-x-[5cqw] bottom-[5cqw]">
        <span className="block font-display text-[7cqw] font-black leading-tight" style={{ color: p.bg }}>
          {text}
        </span>
        <span dir="ltr" className="mt-[1cqw] block text-end font-display text-[4cqw] font-bold" style={{ color: p.accent }}>
          2026
        </span>
        <div className="mt-[2cqw] space-y-[1.2cqw]">
          <span className="block h-[1cqw] w-full rounded-full" style={{ background: p.bg, opacity: 0.25 }} />
          <span className="block h-[1cqw] w-2/3 rounded-full" style={{ background: p.bg, opacity: 0.25 }} />
        </div>
      </div>
    </div>
  );
}

function CardsMockup({ p, text }: MockupProps) {
  return (
    <div className="relative h-[40cqw] w-[66cqw]">
      <div
        className="absolute inset-0 rotate-[10deg] rounded-[2.5cqw] transition-transform duration-700 group-hover:translate-x-[-3cqw] group-hover:rotate-[16deg]"
        style={{
          background: `repeating-linear-gradient(45deg, ${p.accent}, ${p.accent} 3cqw, ${p.bg} 3cqw, ${p.bg} 4cqw)`,
          ...shadow,
        }}
      />
      <div
        className="absolute inset-0 -rotate-6 rounded-[2.5cqw] p-[5cqw] transition-transform duration-700 group-hover:-rotate-12"
        style={{ background: p.ink, ...shadow }}
      >
        <div className="flex items-center gap-[2.5cqw]">
          <span className="h-[9cqw] w-[9cqw] rounded-full" style={{ background: p.accent }} />
          <span className="font-display text-[7cqw] font-black" style={{ color: p.bg }}>
            {text}
          </span>
        </div>
        <div className="absolute inset-x-[5cqw] bottom-[5cqw] space-y-[1.5cqw]">
          <span className="block h-[1.2cqw] w-1/2 rounded-full" style={{ background: p.bg, opacity: 0.8 }} />
          <span className="block h-[1.2cqw] w-1/3 rounded-full" style={{ background: p.bg, opacity: 0.4 }} />
        </div>
      </div>
    </div>
  );
}

function PhoneMockup({ p, text }: MockupProps) {
  return (
    <div className="relative">
      <div
        className="relative aspect-[9/18.5] w-[42cqw] rounded-[7cqw] border-[1.6cqw] border-black bg-black transition-transform duration-700 group-hover:-rotate-3"
        style={shadow}
      >
        <div className="absolute left-1/2 top-[2cqw] z-10 h-[3.5cqw] w-[14cqw] -translate-x-1/2 rounded-full bg-black" />
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[5.5cqw] bg-white">
          <div className="flex items-center gap-[2cqw] p-[3cqw] pt-[8cqw]">
            <span className="h-[6cqw] w-[6cqw] rounded-full" style={{ background: p.accent }} />
            <span className="h-[1.6cqw] w-[14cqw] rounded-full bg-black/15" />
          </div>
          <div
            className="grid aspect-square w-full place-items-center p-[3cqw] text-center"
            style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.ink})` }}
          >
            <span className="font-display text-[6cqw] font-black leading-tight text-white">{text}</span>
          </div>
          <div className="flex items-center gap-[3cqw] p-[3cqw]" style={{ color: p.accent }}>
            <Heart className="h-[5cqw] w-[5cqw] fill-current" />
            <MessageCircle className="h-[5cqw] w-[5cqw] text-black/60" />
            <Send className="h-[5cqw] w-[5cqw] text-black/60" />
          </div>
          <div className="space-y-[1.5cqw] px-[3cqw]">
            <span className="block h-[1.4cqw] w-3/4 rounded-full bg-black/15" />
            <span className="block h-[1.4cqw] w-1/2 rounded-full bg-black/10" />
          </div>
        </div>
      </div>
      {/* قلوب طايرة */}
      {[0, 1, 2].map((i) => (
        <Heart
          key={i}
          className="absolute h-[7cqw] w-[7cqw] fill-current opacity-0 transition-all duration-700 group-hover:opacity-100"
          style={{
            color: p.accent,
            left: `${-12 + i * 6}cqw`,
            top: `${30 + i * 12}cqw`,
            transitionDelay: `${i * 120}ms`,
            transform: `rotate(${-20 + i * 15}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function BagMockup({ p, text }: MockupProps) {
  return (
    <div className="relative mt-[10cqw] aspect-[4/5] w-[44cqw] transition-transform duration-700 group-hover:-rotate-3">
      <div
        className="absolute -top-[13cqw] left-1/2 h-[18cqw] w-[22cqw] -translate-x-1/2 rounded-t-full border-[1.8cqw] border-b-0"
        style={{ borderColor: p.ink }}
      />
      <div className="absolute inset-0 overflow-hidden rounded-b-[2cqw] rounded-t-[0.5cqw]" style={{ background: p.accent, ...shadow }}>
        <div className="h-[5cqw] w-full bg-black/10" />
        <div className="flex h-[calc(100%-5cqw)] flex-col items-center justify-center gap-[3cqw]">
          <span className="grid h-[14cqw] w-[14cqw] place-items-center rounded-full" style={{ background: p.bg }}>
            <span className="h-[5cqw] w-[5cqw] rotate-45 rounded-[1cqw]" style={{ background: p.accent }} />
          </span>
          <span className="font-display text-[6.5cqw] font-black" style={{ color: p.bg }}>
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}

function RollupMockup({ p, text }: MockupProps) {
  return (
    <div className="flex flex-col items-center transition-transform duration-700 group-hover:-translate-y-[2cqw]">
      <div className="relative aspect-[1/2.2] w-[32cqw] overflow-hidden rounded-t-[1cqw]" style={{ background: p.ink, ...shadow }}>
        <div className="absolute inset-x-0 top-0 h-[42%]" style={{ background: p.accent }} />
        <div
          className="absolute left-1/2 top-[30%] h-[16cqw] w-[16cqw] -translate-x-1/2 rounded-full border-[1.6cqw]"
          style={{ borderColor: p.ink, background: p.bg }}
        />
        <div className="absolute inset-x-[3cqw] bottom-[6cqw] text-center">
          <span className="block font-display text-[6.5cqw] font-black" style={{ color: p.bg }}>
            {text}
          </span>
          <div className="mt-[2cqw] space-y-[1.2cqw]">
            <span className="mx-auto block h-[1cqw] w-3/4 rounded-full" style={{ background: p.bg, opacity: 0.4 }} />
            <span className="mx-auto block h-[1cqw] w-1/2 rounded-full" style={{ background: p.bg, opacity: 0.4 }} />
          </div>
        </div>
      </div>
      <div className="h-[3cqw] w-[40cqw] rounded-full bg-black/50" />
    </div>
  );
}

const mockups: Record<MockupType, (props: MockupProps) => JSX.Element> = {
  logo: LogoMockup,
  billboard: BillboardMockup,
  box: BoxMockup,
  poster: PosterMockup,
  cards: CardsMockup,
  phone: PhoneMockup,
  bag: BagMockup,
  rollup: RollupMockup,
};
