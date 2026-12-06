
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
    glow: "rgba(96,165,250,.30)",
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
    glow: "rgba(56,189,248,.30)",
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
    glow: "rgba(129,140,248,.30)",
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
    glow: "rgba(34,211,238,.30)",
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
    glow: "rgba(147,197,253,.30)",
  },
];

const particles = [
  { top: "15%", left: "12%", delay: "0s", size: 5 },
  { top: "72%", left: "18%", delay: "1s", size: 4 },
  { top: "25%", left: "76%", delay: "1.8s", size: 5 },
  { top: "78%", left: "83%", delay: ".5s", size: 4 },
  { top: "48%", left: "55%", delay: "2.4s", size: 3 },
  { top: "12%", left: "48%", delay: "1.3s", size: 3 },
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

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={isArabic ? "بانر لوحة التحكم" : "Dashboard banner"}
      className={`group relative isolate min-h-[190px] w-full overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br ${slide.accent} text-white shadow-[0_18px_55px_rgba(23,33,61,.20)] sm:min-h-[215px] lg:min-h-[235px]`}
    >
      {/* الخلفية */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="durant-hero-glow absolute -right-20 -top-28 h-72 w-72 rounded-full blur-3xl"
          style={{ background: slide.glow }}
        />

        <div className="durant-hero-glow-2 absolute -bottom-40 left-[20%] h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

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
            className="durant-hero-particle absolute rounded-full bg-sky-100"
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

      {/* الحلقات والعنصر البصري */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-[42%] items-center justify-center sm:w-[40%]">
        <div className="durant-hero-ring absolute h-28 w-28 rounded-full border border-white/20 sm:h-40 sm:w-40" />

        <div className="durant-hero-ring-2 absolute h-36 w-36 rounded-full border border-white/10 sm:h-52 sm:w-52" />

        <div
          className="absolute h-28 w-28 rounded-full blur-2xl transition-colors duration-700 sm:h-40 sm:w-40"
          style={{ background: slide.glow }}
        />

        <div
          key={slide.id}
          className="durant-hero-enter relative z-10 flex h-full w-full items-center justify-center"
        >
          <span className="durant-hero-icon select-none text-[65px] drop-shadow-[0_14px_18px_rgba(0,0,0,.35)] sm:text-[88px] lg:text-[108px]">
            {slide.visual}
          </span>
        </div>

        <span className="absolute left-[12%] top-[20%] text-xl text-white/60">
          ✧
        </span>
        <span className="absolute bottom-[17%] right-[12%] text-2xl text-blue-100/80">
          ✦
        </span>
      </div>

      {/* الفاصل */}
      <div className="pointer-events-none absolute inset-y-0 right-[32%] w-[20%] bg-gradient-to-l from-transparent to-[#17213d]/30" />

      {/* المحتوى */}
      <div className="relative z-20 flex min-h-[190px] w-[70%] flex-col items-center justify-center px-3 py-6 text-center sm:min-h-[215px] sm:w-[66%] sm:px-6 lg:min-h-[235px]">
        <div className="durant-hero-enter mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
          </span>

          <span className="text-[9px] font-bold tracking-[2px] text-blue-100 sm:text-[10px]">
            {slide.label}
          </span>
        </div>

        <h2
          key={`title-${slide.id}-${isArabic}`}
          className="durant-hero-enter max-w-[440px] text-[17px] font-black leading-[1.6] text-white drop-shadow-sm sm:text-[23px] lg:text-[28px]"
        >
          {isArabic ? slide.arTitle : slide.enTitle}
        </h2>

        <p
          key={`subtitle-${slide.id}-${isArabic}`}
          className="durant-hero-enter mt-1 text-[10px] font-medium text-blue-100/80 sm:text-xs"
        >
          {isArabic ? slide.arSubtitle : slide.enSubtitle}
        </p>

        <Link
          href={`/grades/${gradeSlug}`}
          className="durant-hero-button mt-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-5 py-2.5 text-[10px] font-black text-[#17213d] shadow-[0_8px_25px_rgba(0,0,0,.2)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:bg-sky-50 hover:shadow-[0_12px_30px_rgba(96,165,250,.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-xs"
        >
          {isArabic ? slide.arButton : slide.enButton}
          <span aria-hidden="true" className="text-sm transition-transform duration-300 group-hover:translate-x-1">
            {isArabic ? "←" : "→"}
          </span>
        </Link>

        <span className="sr-only">{gradeName}</span>
      </div>

      {/* مؤشر الشرائح */}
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

      {/* أزرار السابق والتالي */}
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

      {/* شريط التقدم: خمس ثوانٍ لكل شريحة */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/10">
        <div
          key={`progress-${slide.id}`}
          className="durant-hero-progress h-full rounded-full bg-sky-200 shadow-[0_0_10px_rgba(125,211,252,.8)]"
        />
      </div>

      <style jsx>{`
        .durant-hero-enter {
          animation: durantHeroEnter 650ms cubic-bezier(.2,.75,.25,1) both;
        }

        .durant-hero-icon {
          animation: durantHeroFloat 4s ease-in-out infinite;
        }

        .durant-hero-ring {
          animation: durantHeroRotate 18s linear infinite;
        }

        .durant-hero-ring-2 {
          animation: durantHeroRotate 25s linear infinite reverse;
        }

        .durant-hero-glow {
          animation: durantHeroGlow 7s ease-in-out infinite alternate;
        }

        .durant-hero-glow-2 {
          animation: durantHeroGlow 9s ease-in-out infinite alternate-reverse;
        }

        .durant-hero-particle {
          opacity: .35;
          animation: durantHeroParticle 4s ease-in-out infinite;
        }

        .durant-hero-progress {
          width: 0%;
          animation: durantHeroProgress 5s linear forwards;
        }

        @keyframes durantHeroEnter {
          from {
            opacity: 0;
            transform: translateY(14px) scale(.98);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes durantHeroFloat {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }

        @keyframes durantHeroRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes durantHeroGlow {
          from { transform: translate3d(-8px, 4px, 0) scale(.92); opacity: .65; }
          to { transform: translate3d(12px, -8px, 0) scale(1.12); opacity: 1; }
        }

        @keyframes durantHeroParticle {
          0%, 100% { transform: translateY(0); opacity: .2; }
          50% { transform: translateY(-12px); opacity: .75; }
        }

        @keyframes durantHeroProgress {
          from { width: 0%; }
          to { width: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .durant-hero-enter,
          .durant-hero-icon,
          .durant-hero-ring,
          .durant-hero-ring-2,
          .durant-hero-glow,
          .durant-hero-glow-2,
          .durant-hero-particle,
          .durant-hero-progress {
            animation: none !important;
          }

          .durant-hero-progress {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
