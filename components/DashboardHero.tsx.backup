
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
    setActiveIndex((current) =>
      (current + direction + slides.length) % slides.length
    );
  }, []);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const handleVisibility = () => {
      setPaused(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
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
          ? isArabic ? -1 : 1
          : isArabic ? 1 : -1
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
      className="durant-hero group relative isolate w-full overflow-hidden rounded-[26px] border border-white/15 bg-[#101827] shadow-[0_14px_38px_rgba(15,23,42,.16)] outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      <div className="relative aspect-[16/7.2] min-h-[205px] w-full overflow-hidden sm:aspect-[16/6.5] sm:min-h-[250px] lg:aspect-[16/5.8] lg:min-h-[290px]">

        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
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
              quality={78}
              className="object-cover"
            />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#08101e]/65 via-[#101827]/10 to-black/10" />

        <div
          className={`absolute top-6 z-10 max-w-[85%] sm:top-10 ${
            isArabic ? "right-6 sm:right-12" : "left-6 sm:left-12"
          }`}
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#e8c66b]" />
            DURANT EXPERIENCE
          </div>

          <div key={slide.id} className="durant-text-enter">
            <h2 className="max-w-xl text-xl font-black leading-tight text-white drop-shadow-lg sm:text-3xl lg:text-4xl">
              {isArabic ? slide.title : slide.englishTitle}
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-7 text-white/90 drop-shadow sm:text-sm lg:text-base">
              {isArabic ? slide.subtitle : slide.englishSubtitle}
            </p>
          </div>
        </div>

        <Link
          href={`/grades/${gradeSlug}`}
          aria-label={isArabic ? `الدخول إلى ${gradeName}` : `Open ${gradeName}`}
          className={`absolute bottom-7 z-20 inline-flex items-center gap-3 rounded-full border border-white/30 bg-[#17213d]/90 px-5 py-3 text-xs font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#263f68] sm:px-7 sm:py-3.5 sm:text-sm ${
            isArabic ? "right-6 sm:right-12" : "left-6 sm:left-12"
          }`}
        >
          {isArabic ? "اكتشف المزيد" : "Explore More"}
          <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
        </Link>

        <button
          type="button"
          onClick={() => changeSlide(isArabic ? 1 : -1)}
          aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/30 bg-black/35 text-xl text-white backdrop-blur-sm transition-colors hover:bg-[#17213d] sm:left-5 sm:h-11 sm:w-11"
        >
          {isArabic ? "›" : "‹"}
        </button>

        <button
          type="button"
          onClick={() => changeSlide(isArabic ? -1 : 1)}
          aria-label={isArabic ? "الصورة التالية" : "Next image"}
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl border border-white/30 bg-black/35 text-xl text-white backdrop-blur-sm transition-colors hover:bg-[#17213d] sm:right-5 sm:h-11 sm:w-11"
        >
          {isArabic ? "‹" : "›"}
        </button>

        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-2 backdrop-blur-sm">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={isArabic ? `عرض الصورة ${index + 1}` : `Show image ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-[#e8c66b]"
                  : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {showSkip && (
          <button
            type="button"
            onClick={skipBanner}
            className={`absolute top-4 z-30 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-[11px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/65 sm:top-5 sm:px-5 sm:text-xs ${
              isArabic ? "left-5" : "right-5"
            }`}
          >
            {isArabic ? "تخطي الحركة ✕" : "Skip ✕"}
          </button>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/15">
        <div
          key={`progress-${slide.id}-${paused}`}
          className={`h-full bg-[#e8c66b] ${
            paused ? "w-full" : "durant-progress"
          }`}
        />
      </div>

      <span className="sr-only">{gradeName}</span>

      <style jsx>{`
        .durant-text-enter {
          animation: durantTextEnter 0.65s ease-out both;
        }

        .durant-progress {
          animation: durantProgress ${SLIDE_DURATION}ms linear both;
        }

        @keyframes durantTextEnter {
          from {
            opacity: 0;
            transform: translateY(13px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes durantProgress {
          from { width: 0%; }
          to { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .durant-text-enter,
          .durant-progress {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
