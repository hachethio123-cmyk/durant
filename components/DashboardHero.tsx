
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
    title: "رحلتك إلى عالم التاريخ تبدأ هنا",
    subtitle: "اكتشف الحضارات، وافهم التاريخ، واصنع مستقبلك",
    englishTitle: "YOUR HISTORY JOURNEY STARTS HERE",
    englishSubtitle: "Discover civilizations. Build your future.",
  },
  {
    id: 2,
    image: "/images/durant-history-2.webp",
    alt: "منصة ديورانت التعليمية",
    title: "المعرفة تصنع الفرق",
    subtitle: "تعلم بذكاء، وتقدم كل يوم نحو هدفك",
    englishTitle: "KNOWLEDGE MAKES THE DIFFERENCE",
    englishSubtitle: "Learn smarter. Grow every day.",
  },
  {
    id: 3,
    image: "/images/durant-history-3.webp",
    alt: "الأستاذ أمير عبد الناصر ومنصة ديورانت",
    title: "كن من أوائل الطلبة",
    subtitle: "ابدأ رحلتك نحو التفوق مع ديورانت",
    englishTitle: "BE ONE OF THE BEST",
    englishSubtitle: "Your excellence starts with DURANT.",
  },
];

const SLIDE_DURATION = 6500;

export default function DashboardHero({
  gradeName,
  gradeSlug,
  isArabic,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showSkip, setShowSkip] = useState(true);

  const touchStart = useRef<number | null>(null);

  const slide = slides[activeIndex];

  const changeSlide = useCallback((direction: number) => {
    setActiveIndex((current) => {
      return (current + direction + slides.length) % slides.length;
    });
  }, []);

  // Automatic slideshow
  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [paused]);

  // Stop animations when the tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setPaused(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Touch gestures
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
          ? isArabic ? -1 : 1
          : isArabic ? 1 : -1
      );
    }

    touchStart.current = null;
  }

  // Keyboard navigation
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

  function skipBanner() {
    setShowSkip(false);
    setPaused(true);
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
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setPaused(false);
        }
      }}
      className="durant-hero group relative isolate w-full overflow-hidden rounded-[26px] border border-white/15 bg-[#101827] shadow-[0_18px_55px_rgba(15,23,42,.22)] outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      {/* Main cinematic banner */}
      <div className="relative h-[380px] w-full overflow-hidden sm:h-[460px] lg:h-[510px] xl:h-[550px]">

        {/* Images */}
        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-in-out ${
              activeIndex === index
                ? "z-[1] opacity-100"
                : "z-0 opacity-0"
            }`}
            aria-hidden={activeIndex !== index}
          >
            <Image
              src={item.image}
              alt={isArabic ? item.alt : "DURANT educational platform"}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={85}
              className={`object-cover object-center ${
                activeIndex === index ? "durant-image-active" : ""
              }`}
            />
          </div>
        ))}

        {/* Cinematic lighting */}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#07101f]/85 via-[#101827]/15 to-black/15" />

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#07101f]/30 via-transparent to-transparent" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-[#07101f]/45 to-transparent" />

        {/* Decorative light */}
        <div className="pointer-events-none absolute -right-24 -top-28 z-[3] h-72 w-72 rounded-full bg-[#e8c66b]/10 blur-[90px]" />

        {/* Text content */}
        <div
          className={`absolute top-8 z-10 max-w-[88%] sm:top-14 ${
            isArabic ? "right-6 sm:right-14" : "left-6 sm:left-14"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-[10px] font-bold tracking-[2px] text-white shadow-lg backdrop-blur-md sm:text-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8c66b] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e8c66b]" />
            </span>
            DURANT EXPERIENCE
          </div>

          <div key={slide.id} className="durant-text-enter">
            <h2 className="max-w-2xl text-2xl font-black leading-[1.45] text-white drop-shadow-[0_4px_15px_rgba(0,0,0,.7)] sm:text-3xl lg:text-5xl">
              {isArabic ? slide.title : slide.englishTitle}
            </h2>

            <p className="mt-4 max-w-xl text-sm font-medium leading-8 text-white drop-shadow-[0_3px_10px_rgba(0,0,0,.8)] sm:text-base lg:text-lg">
              {isArabic ? slide.subtitle : slide.englishSubtitle}
            </p>
          </div>
        </div>

        {/* Grade navigation */}
        <Link
          href={`/grades/${gradeSlug}`}
          aria-label={isArabic ? `الدخول إلى ${gradeName}` : `Open ${gradeName}`}
          className={`absolute bottom-12 z-20 inline-flex items-center gap-3 rounded-full border border-white/30 bg-[#17213d]/90 px-6 py-3.5 text-xs font-bold text-white shadow-[0_8px_30px_rgba(0,0,0,.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#e8c66b]/70 hover:bg-[#263f68] sm:bottom-14 sm:px-8 sm:py-4 sm:text-sm ${
            isArabic ? "right-6 sm:right-14" : "left-6 sm:left-14"
          }`}
        >
          {isArabic ? "اكتشف المزيد" : "Explore More"}
          <span className="text-[#e8c66b]" aria-hidden="true">
            {isArabic ? "←" : "→"}
          </span>
        </Link>

        {/* Previous */}
        <button
          type="button"
          onClick={() => changeSlide(isArabic ? 1 : -1)}
          aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/25 bg-black/40 text-2xl text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#e8c66b] hover:bg-[#17213d] sm:left-6 sm:h-12 sm:w-12"
        >
          {isArabic ? "›" : "‹"}
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={() => changeSlide(isArabic ? -1 : 1)}
          aria-label={isArabic ? "الصورة التالية" : "Next image"}
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/25 bg-black/40 text-2xl text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#e8c66b] hover:bg-[#17213d] sm:right-6 sm:h-12 sm:w-12"
        >
          {isArabic ? "‹" : "›"}
        </button>

        {/* Slide indicators */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/20 bg-black/45 px-4 py-2.5 shadow-lg backdrop-blur-md">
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
              className={`h-2 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-9 bg-[#e8c66b] shadow-[0_0_12px_rgba(232,198,107,.6)]"
                  : "w-2 bg-white/65 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Skip */}
        {showSkip && (
          <button
            type="button"
            onClick={skipBanner}
            className={`absolute top-4 z-30 rounded-full border border-white/25 bg-black/40 px-4 py-2 text-[11px] font-bold text-white backdrop-blur-md transition-all hover:border-[#e8c66b]/70 hover:bg-black/65 sm:top-6 sm:px-5 sm:text-xs ${
              isArabic ? "left-5" : "right-5"
            }`}
          >
            {isArabic ? "تخطي الحركة ✕" : "Skip ✕"}
          </button>
        )}
      </div>

      {/* Progress */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/15">
        <div
          key={`progress-${slide.id}-${paused}`}
          className={`h-full bg-[#e8c66b] shadow-[0_0_12px_rgba(232,198,107,.8)] ${
            paused ? "w-full" : "durant-progress"
          }`}
        />
      </div>

      <span className="sr-only">{gradeName}</span>

      <style jsx>{`
        .durant-image-active {
          animation: durantImageZoom ${SLIDE_DURATION}ms ease-out both;
        }

        .durant-text-enter {
          animation: durantTextEnter 0.8s cubic-bezier(.2,.7,.2,1) both;
        }

        .durant-progress {
          animation: durantProgress ${SLIDE_DURATION}ms linear both;
        }

        @keyframes durantImageZoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.075);
          }
        }

        @keyframes durantTextEnter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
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
          .durant-image-active,
          .durant-text-enter,
          .durant-progress {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
