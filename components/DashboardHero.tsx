
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

type Props = {
  gradeName: string;
  gradeSlug: string;
  isArabic: boolean;
};

const slides = [
  {
    id: 1,
    image: "/images/durant-history-1.webp",
    alt: "الأستاذ أمير عبد الناصر وسط الحضارة المصرية والتاريخ",
  },
  {
    id: 2,
    image: "/images/durant-history-2.webp",
    alt: "منصة ديورانت التعليمية ورحلة المعرفة التاريخية",
  },
  {
    id: 3,
    image: "/images/durant-history-3.webp",
    alt: "الأستاذ أمير عبد الناصر وهوية منصة ديورانت",
  },
];

export default function DashboardHero({
  gradeName,
  gradeSlug,
  isArabic,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  const slide = slides[activeIndex];

  const changeSlide = useCallback((direction: number) => {
    setActiveIndex((current) =>
      (current + direction + slides.length) % slides.length
    );
  }, []);

  // تشغيل تلقائي خفيف، ويتوقف عند مرور المؤشر أو التركيز على البانر.
  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  // إيقاف التشغيل عندما تكون الصفحة في الخلفية.
  useEffect(() => {
    const handleVisibility = () => {
      setPaused(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStart.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;

    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const distance = end - touchStart.current;

    if (Math.abs(distance) > 45) {
      changeSlide(
        distance > 0
          ? isArabic
            ? -1
            : 1
          : isArabic
            ? 1
            : -1
      );
    }

    touchStart.current = null;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeSlide(isArabic ? -1 : 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeSlide(isArabic ? 1 : -1);
    }
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={isArabic ? "بانر لوحة التحكم" : "Dashboard banner"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
      className="durant-photo-slider group relative isolate w-full overflow-hidden rounded-[26px] border border-white/15 bg-[#101827] shadow-[0_14px_38px_rgba(15,23,42,.18)] outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      {/* الصورة الرئيسية */}
      <div className="relative aspect-[16/7.2] min-h-[190px] w-full overflow-hidden sm:aspect-[16/6.5] sm:min-h-[240px] lg:aspect-[16/5.8] lg:min-h-[285px]">
        <Image
          key={slide.id}
          src={slide.image}
          alt={isArabic ? slide.alt : "DURANT educational platform"}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 640px) 100vw, (max-width: 1200px) 100vw, 1200px"
          quality={82}
          className="durant-slide-image object-cover"
        />

        {/* تدرج بسيط لتحسين ظهور الصورة */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/[0.04]" />

        {/* زر الانتقال للصف الدراسي */}
        <Link
          href={`/grades/${gradeSlug}`}
          aria-label={
            isArabic
              ? `الدخول إلى ${gradeName}`
              : `Open ${gradeName}`
          }
          className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#17213d]/85 px-4 py-2.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-[#263f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-7 sm:right-8 sm:px-5 sm:py-3 sm:text-sm"
        >
          {isArabic ? "اكتشف المزيد" : "Explore More"}
          <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
        </Link>

        {/* الأسهم */}
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
          className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/40 bg-[#101827]/70 text-2xl text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-[#17213d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-5 sm:h-12 sm:w-12"
        >
          {isArabic ? "›" : "‹"}
        </button>

        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label={isArabic ? "الصورة التالية" : "Next image"}
          className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-white/40 bg-[#101827]/70 text-2xl text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-[#17213d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-5 sm:h-12 sm:w-12"
        >
          {isArabic ? "‹" : "›"}
        </button>

        {/* مؤشرات الصور */}
        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-2 backdrop-blur-sm">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={
                isArabic
                  ? `عرض الصورة ${index + 1}`
                  : `Show image ${index + 1}`
              }
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                activeIndex === index
                  ? "w-7 bg-white"
                  : "w-2 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* شريط تقدم خفيف */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/15">
        <div
          key={`progress-${slide.id}-${paused}`}
          className={`h-full bg-[#e8c66b] ${
            paused ? "" : "durant-slider-progress"
          }`}
        />
      </div>

      <span className="sr-only">{gradeName}</span>

      <style jsx>{`
        .durant-slide-image {
          animation: durantImageEnter 0.65s ease-out both;
        }

        .durant-slider-progress {
          animation: durantProgress 6.5s linear both;
        }

        @keyframes durantImageEnter {
          from {
            opacity: 0.55;
            transform: scale(1.015);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes durantProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .durant-slide-image,
          .durant-slider-progress {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
