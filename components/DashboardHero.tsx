
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Props = {
  gradeName: string;
  gradeSlug: string;
  isArabic: boolean;
};

const slides = [
  {
    id: 1,
    arTitle: "استمر في التعلم.. فالمستقبل ينتظرك!",
    enTitle: "Keep Learning... Your Future Awaits!",
    arButton: "ابدأ الآن",
    enButton: "Start Now",
    visual: "🎓",
    accent: "from-[#101b35] via-[#203d68] to-[#17213d]",
    glow: "bg-blue-300/20",
  },
  {
    id: 2,
    arTitle: "كل يوم فرصة جديدة للنجاح",
    enTitle: "Every Day Is a New Chance",
    arButton: "واصل التعلم",
    enButton: "Keep Learning",
    visual: "📚",
    accent: "from-[#101d32] via-[#245477] to-[#17213d]",
    glow: "bg-sky-300/20",
  },
  {
    id: 3,
    arTitle: "اكتشف العالم وافهم التاريخ",
    enTitle: "Discover the World and History",
    arButton: "اكتشف موادك",
    enButton: "Explore Subjects",
    visual: "🌍",
    accent: "from-[#151d3a] via-[#344b76] to-[#17213d]",
    glow: "bg-indigo-300/20",
  },
  {
    id: 4,
    arTitle: "لا تتوقف حتى تصل إلى حلمك",
    enTitle: "Never Stop Chasing Your Dreams",
    arButton: "ابدأ الآن",
    enButton: "Get Started",
    visual: "🏆",
    accent: "from-[#111d38] via-[#315078] to-[#17213d]",
    glow: "bg-cyan-300/20",
  },
  {
    id: 5,
    arTitle: "ديورانت.. طريقك نحو التميّز",
    enTitle: "DURANT — Your Path to Excellence",
    arButton: "انطلق نحو النجاح",
    enButton: "Start Your Journey",
    visual: "✨",
    accent: "from-[#101a35] via-[#284a70] to-[#17213d]",
    glow: "bg-blue-200/20",
  },
];

export default function DashboardHero({
  gradeName,
  gradeSlug,
  isArabic,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reduceMotion.matches || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slide = slides[activeIndex];

  function changeSlide(direction: number) {
    setActiveIndex(
      (current) =>
        (current + direction + slides.length) % slides.length
    );
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={isArabic ? "بانر لوحة التحكم" : "Dashboard banner"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className={`group relative isolate min-h-[158px] w-full overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-br ${slide.accent} text-white shadow-[0_16px_45px_rgba(23,33,61,0.16)] sm:min-h-[180px] lg:min-h-[205px]`}
    >
      {/* الخلفية الهندسية */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -right-12 -top-20 h-64 w-64 rounded-full ${slide.glow} blur-2xl transition-colors duration-700`}
        />

        <div className="absolute -bottom-32 left-[25%] h-64 w-64 rounded-full bg-blue-400/10 blur-2xl" />

        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage:
              "linear-gradient(to left, black, transparent 75%)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071225]/45 via-transparent to-white/[0.04]" />
      </div>

      {/* الجانب البصري */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-[42%] items-center justify-center sm:w-[40%]">
        <div className="absolute h-28 w-28 rounded-full border border-white/10 sm:h-40 sm:w-40" />

        <div className="absolute h-36 w-36 rounded-full border border-white/[0.07] sm:h-52 sm:w-52" />

        <div className="absolute h-24 w-24 rounded-full bg-blue-300/10 blur-xl sm:h-36 sm:w-36" />

        <div
          key={slide.id}
          className="relative z-10 flex h-full w-full items-center justify-center"
        >
          <span className="select-none text-[65px] drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-110 sm:text-[88px] lg:text-[108px]">
            {slide.visual}
          </span>
        </div>

        <span className="absolute left-[12%] top-[20%] text-xl text-white/50 sm:text-2xl">
          ✧
        </span>

        <span className="absolute bottom-[17%] right-[12%] text-2xl text-blue-100/70">
          ✦
        </span>
      </div>

      {/* فاصل بصري */}
      <div className="pointer-events-none absolute inset-y-0 right-[32%] w-[20%] bg-gradient-to-l from-transparent to-[#17213d]/25" />

      {/* المحتوى */}
      <div className="relative z-20 flex min-h-[158px] w-[68%] flex-col items-center justify-center px-3 py-5 text-center sm:min-h-[180px] sm:w-[65%] sm:px-6 lg:min-h-[205px]">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,.8)]" />
          <span className="text-[9px] font-bold tracking-[2px] text-blue-100 sm:text-[10px]">
            DURANT LEARNING EXPERIENCE
          </span>
        </div>

        <h2
          key={`${slide.id}-${isArabic}`}
          className="max-w-[420px] text-[16px] font-black leading-[1.6] text-white drop-shadow-sm sm:text-[22px] lg:text-[27px]"
        >
          {isArabic ? slide.arTitle : slide.enTitle}
        </h2>

        <p className="mt-1 text-[10px] font-medium text-blue-100/75 sm:text-xs">
          {isArabic
            ? "رحلتك نحو التفوق تبدأ بخطوة"
            : "Your journey to excellence starts here"}
        </p>

        <Link
          href={`/grades/${gradeSlug}`}
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2 text-[10px] font-black text-[#17213d] shadow-[0_6px_20px_rgba(0,0,0,.16)] transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-[0_10px_25px_rgba(0,0,0,.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5 sm:text-xs"
        >
          {isArabic ? slide.arButton : slide.enButton}
          <span aria-hidden="true" className="text-sm">
            {isArabic ? "←" : "→"}
          </span>
        </Link>

        <span className="sr-only">{gradeName}</span>
      </div>

      {/* مؤشرات الشرائح */}
      <div className="absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={
              isArabic ? `الشريحة ${index + 1}` : `Slide ${index + 1}`
            }
            aria-current={activeIndex === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
              activeIndex === index
                ? "w-6 bg-white"
                : "w-1.5 bg-white/40 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* أزرار التنقل */}
      <div className="absolute bottom-2 left-2 z-30 flex gap-1.5">
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label={isArabic ? "الشريحة السابقة" : "Previous slide"}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-sm text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "→" : "←"}
        </button>

        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label={isArabic ? "الشريحة التالية" : "Next slide"}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-sm text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "←" : "→"}
        </button>
      </div>
    </section>
  );
}
