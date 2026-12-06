
"use client";

import {
  useEffect,
  useRef,
  useState,
  type TouchEvent,
  type KeyboardEvent,
} from "react";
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
    glow: "rgba(96,165,250,.5)",
    color: "from-[#101b35] via-[#203d68] to-[#17213d]",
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
    glow: "rgba(56,189,248,.5)",
    color: "from-[#101d32] via-[#245477] to-[#17213d]",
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
    glow: "rgba(129,140,248,.5)",
    color: "from-[#151d3a] via-[#344b76] to-[#17213d]",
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
    glow: "rgba(34,211,238,.5)",
    color: "from-[#111d38] via-[#315078] to-[#17213d]",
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
    glow: "rgba(147,197,253,.5)",
    color: "from-[#101a35] via-[#284a70] to-[#17213d]",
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
  { top: "90%", left: "55%", delay: "1.6s", size: 3 },
  { top: "8%", left: "90%", delay: "2.2s", size: 4 },
];

export default function DashboardHero({
  gradeName,
  gradeSlug,
  isArabic,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const secretClicks = useRef(0);

  const slide = slides[activeIndex];

  function changeSlide(direction: number) {
    setActiveIndex(
      (current) => (current + direction + slides.length) % slides.length
    );
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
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

  function handleCoreClick() {
    secretClicks.current += 1;

    if (secretClicks.current >= 7) {
      setSecretOpen(true);
      secretClicks.current = 0;
      return;
    }

    changeSlide(1);
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={isArabic ? "بانر لوحة التحكم" : "Dashboard banner"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`durant-visionary group relative isolate w-full overflow-hidden rounded-[26px] border border-white/15 bg-gradient-to-br ${slide.color} text-white shadow-[0_22px_65px_rgba(23,33,61,.28)]`}
    >
      {/* Cinematic background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="vision-glow absolute -right-24 -top-28 h-80 w-80 rounded-full blur-3xl"
          style={{ background: slide.glow }}
        />
        <div className="vision-glow-two absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071225]/60 via-transparent to-white/[0.06]" />

        {particles.map((particle, index) => (
          <span
            key={index}
            className="vision-particle absolute rounded-full bg-sky-100"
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

      {/* Main content: text right in Arabic, visual left */}
      <div className="relative z-10 flex min-h-[235px] flex-row items-center sm:min-h-[265px] lg:min-h-[295px]">
        <div className="relative z-20 flex w-[62%] flex-col items-center justify-center px-2 py-8 text-center sm:px-5 lg:px-8">
          <div
            key={`label-${slide.id}`}
            className="vision-enter mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-sky-300 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-sky-300" />
            </span>
            <span className="text-[8px] font-bold tracking-[1.5px] text-blue-100 sm:text-[10px] sm:tracking-[2px]">
              {slide.label}
            </span>
          </div>

          <h2
            key={`title-${slide.id}-${isArabic}`}
            className="vision-enter max-w-[470px] text-[16px] font-black leading-[1.65] text-white drop-shadow-md sm:text-[23px] lg:text-[29px]"
          >
            {isArabic ? slide.arTitle : slide.enTitle}
          </h2>

          <p
            key={`subtitle-${slide.id}-${isArabic}`}
            className="vision-enter mt-2 max-w-[420px] text-[9px] font-medium leading-5 text-blue-100/85 sm:text-xs"
          >
            {isArabic ? slide.arSubtitle : slide.enSubtitle}
          </p>

          <Link
            href={`/grades/${gradeSlug}`}
            className="vision-cta mt-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-4 py-2.5 text-[10px] font-black text-[#17213d] shadow-[0_8px_25px_rgba(0,0,0,.22)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-sky-50 hover:shadow-[0_12px_30px_rgba(96,165,250,.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:text-xs"
          >
            {isArabic ? slide.arButton : slide.enButton}
            <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
              {isArabic ? "←" : "→"}
            </span>
          </Link>

          <span className="sr-only">{gradeName}</span>
        </div>

        {/* Interactive 3D visual */}
        <div className="relative flex w-[38%] items-center justify-center self-stretch overflow-visible">
          <div className="vision-orbit absolute h-[118px] w-[118px] rounded-full border border-white/20 sm:h-[165px] sm:w-[165px] lg:h-[205px] lg:w-[205px]">
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_15px_#7dd3fc]" />
          </div>

          <div className="vision-orbit-reverse absolute h-[95px] w-[95px] rounded-full border border-dashed border-white/20 sm:h-[135px] sm:w-[135px] lg:h-[170px] lg:w-[170px]" />

          <div
            className="absolute h-24 w-24 rounded-full blur-2xl transition-all duration-700 sm:h-36 sm:w-36"
            style={{ background: slide.glow }}
          />

          <div className="vision-halo absolute h-[105px] w-[105px] rounded-[32px] border border-white/10 sm:h-[145px] sm:w-[145px] lg:h-[175px] lg:w-[175px]" />

          <button
            type="button"
            onClick={handleCoreClick}
            aria-label={isArabic ? "تفاعل مع مجسم ديورانت" : "Interact with DURANT"}
            className="vision-core relative z-10 flex h-[92px] w-[92px] items-center justify-center rounded-[27px] border border-white/30 bg-gradient-to-br from-white/30 via-white/[0.10] to-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,.4),0_20px_50px_rgba(0,0,0,.3)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[130px] sm:w-[130px] sm:rounded-[35px] lg:h-[155px] lg:w-[155px] lg:rounded-[42px]"
          >
            <span
              key={slide.id}
              className="vision-symbol select-none text-[52px] drop-shadow-[0_12px_16px_rgba(0,0,0,.35)] sm:text-[76px] lg:text-[92px]"
            >
              {slide.visual}
            </span>

            <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-[#263f68] text-xs text-white shadow-lg">
              ✦
            </span>
            <span className="absolute -bottom-2 -left-2 h-5 w-5 rounded-full border border-white/30 bg-sky-300 shadow-[0_0_18px_rgba(125,211,252,.8)]" />
          </button>

          <span className="vision-chip absolute left-[3%] top-[16%] rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[7px] font-black tracking-wider text-blue-100 backdrop-blur-md sm:text-[9px]">
            LEARN
          </span>

          <span className="vision-chip vision-chip-delay absolute bottom-[17%] right-[1%] rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[7px] font-black tracking-wider text-blue-100 backdrop-blur-md sm:text-[9px]">
            ACHIEVE
          </span>

          <span className="absolute bottom-[13%] left-[12%] text-lg text-white/60">
            ✧
          </span>
        </div>
      </div>

      {/* Secret interaction */}
      {secretOpen && (
        <div
          className="vision-secret absolute inset-0 z-40 flex items-center justify-center bg-[#08152b]/95 p-5 text-center backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={isArabic ? "رسالة خاصة" : "A special message"}
        >
          <div className="max-w-sm">
            <div className="mb-3 text-4xl">✦</div>
            <p className="text-lg font-black text-white">
              {isArabic ? "كل حكاية عظيمة بدأت بحلم." : "Every great story began with a dream."}
            </p>
            <p className="mt-2 text-sm leading-7 text-blue-100/80">
              {isArabic
                ? "خليك مكمل.. اللي جاي أجمل."
                : "Keep going. The best is yet to come."}
            </p>
            <button
              type="button"
              onClick={() => setSecretOpen(false)}
              className="mt-5 rounded-full border border-white/25 bg-white px-5 py-2 text-xs font-black text-[#17213d] transition hover:scale-105"
            >
              {isArabic ? "متابعة الرحلة" : "Continue"}
            </button>
          </div>
        </div>
      )}

      {/* Slide navigation */}
      <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={isArabic ? `الشريحة ${index + 1}` : `Slide ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
              activeIndex === index
                ? "w-8 bg-white shadow-[0_0_12px_rgba(255,255,255,.8)]"
                : "w-1.5 bg-white/40 hover:w-4 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-2 left-2 z-30 flex gap-1.5">
        <button
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label={isArabic ? "الشريحة السابقة" : "Previous slide"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm text-white backdrop-blur-md transition hover:scale-110 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "→" : "←"}
        </button>
        <button
          type="button"
          onClick={() => changeSlide(1)}
          aria-label={isArabic ? "الشريحة التالية" : "Next slide"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sm text-white backdrop-blur-md transition hover:scale-110 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {isArabic ? "←" : "→"}
        </button>
      </div>

      {/* Five-second progress */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] overflow-hidden bg-white/10">
        <div
          key={`progress-${slide.id}`}
          className="vision-progress h-full rounded-full bg-sky-200 shadow-[0_0_12px_rgba(125,211,252,.9)]"
        />
      </div>

      <style jsx>{`
        .vision-enter {
          animation: visionEnter .7s cubic-bezier(.2,.75,.25,1) both;
        }

        .vision-symbol {
          animation: visionFloat 4s ease-in-out infinite;
        }

        .vision-core {
          transform-style: preserve-3d;
          animation: visionCore 6s ease-in-out infinite;
        }

        .vision-halo {
          animation: visionHalo 8s ease-in-out infinite;
        }

        .vision-orbit {
          animation: visionRotate 17s linear infinite;
        }

        .vision-orbit-reverse {
          animation: visionRotate 24s linear infinite reverse;
        }

        .vision-glow {
          animation: visionGlow 7s ease-in-out infinite alternate;
        }

        .vision-glow-two {
          animation: visionGlow 9s ease-in-out infinite alternate-reverse;
        }

        .vision-particle {
          opacity: .3;
          animation: visionParticle 4s ease-in-out infinite;
        }

        .vision-chip {
          animation: visionChip 4s ease-in-out infinite;
        }

        .vision-chip-delay {
          animation-delay: 1.5s;
        }

        .vision-progress {
          width: 0%;
          animation: visionProgress 5s linear forwards;
        }

        .vision-cta {
          position: relative;
          overflow: hidden;
        }

        .vision-cta::after {
          content: "";
          position: absolute;
          top: -50%;
          left: -90%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent);
          transition: left .7s ease;
        }

        .vision-cta:hover::after {
          left: 140%;
        }

        .vision-secret {
          animation: secretReveal .45s ease both;
        }

        @keyframes visionEnter {
          from { opacity: 0; transform: translateY(16px) scale(.97); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }

        @keyframes visionFloat {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-12px) rotate(5deg); }
        }

        @keyframes visionCore {
          0%, 100% {
            box-shadow: inset 0 1px 1px rgba(255,255,255,.35), 0 20px 50px rgba(0,0,0,.28);
          }
          50% {
            box-shadow: inset 0 1px 1px rgba(255,255,255,.5), 0 22px 55px rgba(56,189,248,.2);
          }
        }

        @keyframes visionHalo {
          0%, 100% { transform: rotate(0deg) scale(.96); opacity: .5; }
          50% { transform: rotate(12deg) scale(1.08); opacity: 1; }
        }

        @keyframes visionRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes visionGlow {
          from { transform: translate3d(-8px,4px,0) scale(.92); opacity: .6; }
          to { transform: translate3d(12px,-8px,0) scale(1.12); opacity: 1; }
        }

        @keyframes visionParticle {
          0%, 100% { transform: translateY(0); opacity: .2; }
          50% { transform: translateY(-13px); opacity: .8; }
        }

        @keyframes visionChip {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes visionProgress {
          from { width: 0%; }
          to { width: 100%; }
        }

        @keyframes secretReveal {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 420px) {
          .durant-visionary { border-radius: 20px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .vision-enter,
          .vision-symbol,
          .vision-core,
          .vision-halo,
          .vision-orbit,
          .vision-orbit-reverse,
          .vision-glow,
          .vision-glow-two,
          .vision-particle,
          .vision-chip,
          .vision-progress {
            animation: none !important;
          }

          .vision-progress { width: 100%; }
        }
      `}</style>
    </section>
  );
}
