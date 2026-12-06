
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
    arSubtitle: "كل خطوة بتقربك من حلمك",
    enSubtitle: "Every step takes you closer to your dream",
    arButton: "ابدأ رحلتك الآن",
    enButton: "Start Your Journey",
    visual: "🎓",
    label: "YOUR FUTURE",
    accent: "from-[#101b35] via-[#203d68] to-[#17213d]",
    glow: "rgba(96,165,250,.32)",
  },
  {
    id: 2,
    arTitle: "كل يوم فرصة جديدة للنجاح",
    enTitle: "Every Day Is a New Chance",
    arSubtitle: "تعلم اليوم.. واصنع نجاح الغد",
    enSubtitle: "Learn today. Build tomorrow.",
    arButton: "واصل التعلم",
    enButton: "Keep Learning",
    visual: "📚",
    label: "KEEP GROWING",
    accent: "from-[#101d32] via-[#245477] to-[#17213d]",
    glow: "rgba(56,189,248,.32)",
  },
  {
    id: 3,
    arTitle: "اكتشف العالم وافهم التاريخ",
    enTitle: "Discover the World and History",
    arSubtitle: "المعرفة هي بداية كل إنجاز",
    enSubtitle: "Knowledge is the beginning of every achievement",
    arButton: "اكتشف موادك",
    enButton: "Explore Subjects",
    visual: "🌍",
    label: "EXPLORE MORE",
    accent: "from-[#151d3a] via-[#344b76] to-[#17213d]",
    glow: "rgba(129,140,248,.32)",
  },
  {
    id: 4,
    arTitle: "لا تتوقف حتى تصل إلى حلمك",
    enTitle: "Never Stop Chasing Your Dreams",
    arSubtitle: "الاجتهاد يصنع الفرق",
    enSubtitle: "Consistency makes the difference",
    arButton: "انطلق نحو هدفك",
    enButton: "Chase Your Goal",
    visual: "🏆",
    label: "DREAM BIG",
    accent: "from-[#111d38] via-[#315078] to-[#17213d]",
    glow: "rgba(34,211,238,.32)",
  },
  {
    id: 5,
    arTitle: "ديورانت.. طريقك نحو التميّز",
    enTitle: "DURANT — Your Path to Excellence",
    arSubtitle: "مكانك هنا لتتعلم وتتطور وتتفوق",
    enSubtitle: "Learn, improve, and achieve more with DURANT",
    arButton: "ابدأ الآن",
    enButton: "Get Started",
    visual: "✨",
    label: "DURANT EXPERIENCE",
    accent: "from-[#101a35] via-[#284a70] to-[#17213d]",
    glow: "rgba(147,197,253,.32)",
  },
];

const particles = [
  { top: "12%", left: "12%", delay: "0s", size: 4 },
  { top: "75%", left: "18%", delay: "1s", size: 5 },
  { top: "22%", left: "78%", delay: "1.8s", size: 4 },
  { top: "80%", left: "85%", delay: ".5s", size: 3 },
  { top: "48%", left: "52%", delay: "2.4s", size: 4 },
  { top: "15%", left: "48%", delay: "1.3s", size: 3 },
  { top: "60%", left: "92%", delay: "2s", size: 4 },
  { top: "35%", left: "8%", delay: ".8s", size: 3 },
];

export default function DashboardHero({
  gradeName,
  gradeSlug,
  isArabic,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeIndex];

  function changeSlide(direction: number) {
    setActiveIndex(
      (current) => (current + direction + slides.length) % slides.length
    );
  }

  const visualPosition = isArabic
    ? { left: 0, right: "auto" }
    : { right: 0, left: "auto" };

  const contentPosition = isArabic
    ? { right: 0, left: "auto" }
    : { left: 0, right: "auto" };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={isArabic ? "بانر لوحة التحكم" : "Dashboard banner"}
      className={`durant-hero group relative isolate min-h-[205px] w-full overflow-hidden rounded-[25px] border border-white/10 bg-gradient-to-br ${slide.accent} text-white shadow-[0_18px_55px_rgba(23,33,61,.20)] sm:min-h-[225px] lg:min-h-[245px]`}
    >
      {/* الخلفية المتحركة */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="hero-glow absolute -top-28 h-72 w-72 rounded-full blur-3xl"
          style={{
            ...visualPosition,
            background: slide.glow,
          }}
        />

        <div className="hero-glow-two absolute -bottom-40 left-[20%] h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
            maskImage: "linear-gradient(to left, black, transparent 85%)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071225]/50 via-transparent to-white/[0.04]" />

        {particles.map((particle, index) => (
          <span
            key={index}
            className="hero-particle absolute rounded-full bg-sky-100"
            style={{
              top: particle.top,
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* الجانب البصري: يسار العربي ويمين الإنجليزي */}
      <div
        className="pointer-events-none absolute inset-y-0 flex w-[38%] items-center justify-center"
        style={visualPosition}
      >
        <div className="hero-ring absolute h-28 w-28 rounded-full border border-white/20 sm:h-40 sm:w-40 lg:h-48 lg:w-48" />

        <div className="hero-ring-two absolute h-36 w-36 rounded-full border border-white/10 sm:h-52 sm:w-52 lg:h-60 lg:w-60" />

        <div
          className="absolute h-24 w-24 rounded-full blur-2xl sm:h-36 sm:w-36"
          style={{ background: slide.glow }}
        />

        <div
          key={slide.id}
          className="hero-visual-enter relative z-10 flex h-full w-full items-center justify-center"
        >
          <span className="hero-floating-icon select-none text-[57px] drop-shadow-[0_14px_18px_rgba(0,0,0,.4)] sm:text-[82px] lg:text-[105px]">
            {slide.visual}
          </span>
        </div>

        <span className="absolute left-[15%] top-[20%] text-xl text-white/60">
          ✧
        </span>
        <span className="absolute bottom-[17%] right-[14%] text-2xl text-blue-100/80">
          ✦
        </span>
        <span className="absolute right-[18%] top-[18%] text-xs text-white/50">
          ✦
        </span>
      </div>

      {/* فاصل بين الجانبين */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[12%]"
        style={{
          ...visualPosition,
          background: isArabic
            ? "linear-gradient(to left, transparent, rgba(23,33,61,.35))"
            : "linear-gradient(to right, transparent, rgba(23,33,61,.35))",
        }}
      />

      {/* المحتوى: يمين العربي ويسار الإنجليزي */}
      <div
        className="absolute inset-y-0 z-20 flex w-[62%] flex-col items-center justify-center px-2 py-6 text-center sm:px-5"
        style={contentPosition}
      >
        <div className="hero-text-enter mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
          </span>

          <span className="text-[8px] font-bold tracking-[1.5px] text-blue-100 sm:text-[10px] sm:tracking-[2px]">
            {slide.label}
          </span>
        </div>

        <h2
          key={`title-${slide.id}-${isArabic}`}
          className="hero-text-enter max-w-[440px] text-[16px] font-black leading-[1.6] text-white drop-shadow-sm sm:text-[22px] lg:text-[28px]"
        >
          {isArabic ? slide.arTitle : slide.enTitle}
        </h2>

        <p
          key={`subtitle-${slide.id}-${isArabic}`}
          className="hero-text-enter mt-1 max-w-[400px] text-[9px] font-medium leading-5 text-blue-100/80 sm:text-xs"
        >
          {isArabic ? slide.arSubtitle : slide.enSubtitle}
        </p>

        <Link
          href={`/grades/${gradeSlug}`}
          className="hero-cta mt-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-4 py-2.5 text-[10px] font-black text-[#17213d] shadow-[0_8px_25px_rgba(0,0,0,.2)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-sky-50 hover:shadow-[0_12px_30px_rgba(96,165,250,.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-xs"
        >
          {isArabic ? slide.arButton : slide.enButton}
          <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
            {isArabic ? "←" : "→"}
          </span>
        </Link>

        <span className="sr-only">{gradeName}</span>
      </div>

      {/* مؤشرات الشرائح */}
      <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={
              isArabic ? `الشريحة ${index + 1}` : `Slide ${index + 1}`
            }
            aria-current={activeIndex === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
              activeIndex === index
                ? "w-8 bg-white shadow-[0_0_12px_rgba(255,255,255,.7)]"
                : "w-1.5 bg-white/40 hover:w-4 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* أزرار التحكم */}
      <div className="absolute bottom-2 left-2 z-30 flex gap-1.5">
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label={isArabic ? "الشريحة السابقة" : "Previous slide"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.10] text-sm text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "→" : "←"}
        </button>

        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label={isArabic ? "الشريحة التالية" : "Next slide"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.10] text-sm text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "←" : "→"}
        </button>
      </div>

      {/* شريط التقدم */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/10">
        <div
          key={`progress-${slide.id}`}
          className="hero-progress h-full rounded-full bg-sky-200 shadow-[0_0_10px_rgba(125,211,252,.8)]"
        />
      </div>

      <style jsx>{`
        .hero-text-enter,
        .hero-visual-enter {
          animation: heroEnter 650ms cubic-bezier(.2,.75,.25,1) both;
        }

        .hero-floating-icon {
          animation: heroFloat 4s ease-in-out infinite;
          transform-origin: center;
        }

        .hero-ring {
          animation: heroRotate 18s linear infinite;
        }

        .hero-ring-two {
          animation: heroRotate 25s linear infinite reverse;
        }

        .hero-glow {
          animation: heroGlow 7s ease-in-out infinite alternate;
        }

        .hero-glow-two {
          animation: heroGlow 9s ease-in-out infinite alternate-reverse;
        }

        .hero-particle {
          opacity: .35;
          animation: heroParticle 4s ease-in-out infinite;
        }

        .hero-progress {
          width: 0%;
          animation: heroProgress 5s linear forwards;
        }

        .hero-cta {
          position: relative;
          overflow: hidden;
        }

        .hero-cta::before {
          content: "";
          position: absolute;
          top: -50%;
          left: -80%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.8),
            transparent
          );
          transition: left 650ms ease;
        }

        .hero-cta:hover::before {
          left: 140%;
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(14px) scale(.97);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes heroFloat {
          0%, 100% {
            transform: translateY(0) rotate(-4deg);
          }
          50% {
            transform: translateY(-11px) rotate(4deg);
          }
        }

        @keyframes heroRotate {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes heroGlow {
          from {
            transform: translate3d(-8px, 4px, 0) scale(.92);
            opacity: .6;
          }
          to {
            transform: translate3d(12px, -8px, 0) scale(1.12);
            opacity: 1;
          }
        }

        @keyframes heroParticle {
          0%, 100% {
            transform: translateY(0);
            opacity: .2;
          }
          50% {
            transform: translateY(-12px);
            opacity: .8;
          }
        }

        @keyframes heroProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-text-enter,
          .hero-visual-enter,
          .hero-floating-icon,
          .hero-ring,
          .hero-ring-two,
          .hero-glow,
          .hero-glow-two,
          .hero-particle,
          .hero-progress {
            animation: none !important;
          }

          .hero-progress {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
