
"use client";

import { useEffect, useState } from "react";

type DurantWelcomeProps = {
  onEnter: () => void;
  language: "ar" | "en";
};

const features = [
  {
    icon: "📚",
    ar: "الدروس التعليمية",
    en: "Learning Lessons",
    descAr: "دروس منظمة في التاريخ والدراسات الاجتماعية.",
    descEn: "Organized history and social studies lessons.",
  },
  {
    icon: "🏆",
    ar: "الإنجازات والمستويات",
    en: "Achievements & Levels",
    descAr: "حقق الإنجازات وتقدم إلى مستويات جديدة.",
    descEn: "Unlock achievements and reach new levels.",
  },
  {
    icon: "🪙",
    ar: "العملات الذهبية",
    en: "Gold Coins",
    descAr: "احصل على المكافآت مع تقدمك في التعلم.",
    descEn: "Earn rewards as you learn.",
  },
  {
    icon: "📊",
    ar: "متابعة التقدم",
    en: "Learning Progress",
    descAr: "تابع تطور مستواك وإنجازاتك.",
    descEn: "Track your learning progress.",
  },
  {
    icon: "📝",
    ar: "الاختبارات",
    en: "Exams",
    descAr: "اختبر معلوماتك واكتشف مستواك.",
    descEn: "Test your knowledge and discover your level.",
  },
  {
    icon: "🌍",
    ar: "تجربة تعليمية تفاعلية",
    en: "Interactive Experience",
    descAr: "عالم تعليمي يجمع التعلم والتحفيز.",
    descEn: "An educational world built around learning.",
  },
];

export default function DurantWelcome({
  onEnter,
  language,
}: DurantWelcomeProps) {
  const isArabic = language === "ar";
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage >= 3) return;

    const durations = [3200, 3000, 4000];

    const timer = window.setTimeout(() => {
      setStage((current) => Math.min(current + 1, 3));
    }, durations[stage]);

    return () => window.clearTimeout(timer);
  }, [stage]);

  const content = [
    {
      eyebrow: isArabic ? "صناعة وتطوير" : "CREATED & DEVELOPED BY",
      title: isArabic ? "محمد سامح فريد" : "Mohamed Sameh Farid",
      description: isArabic
        ? "تطوير وبرمجة منصة DURANT التعليمية"
        : "Development of the DURANT learning platform",
    },
    {
      eyebrow: isArabic ? "المعلم" : "TEACHER",
      title: isArabic ? "الأستاذ أمير عبد الناصر" : "Mr. Amir Abdel Nasser",
      description: isArabic
        ? "التاريخ والدراسات الاجتماعية"
        : "History & Social Studies",
    },
    {
      eyebrow: isArabic ? "حكاية المنصة" : "OUR STORY",
      title: isArabic ? "من هنا بدأت DURANT" : "The DURANT Journey",
      description: isArabic
        ? "بدأت الفكرة لتقديم تجربة تعليمية تجمع المعرفة والتنظيم والتفاعل، وتساعد الطالب على متابعة رحلته وتحقيق أهدافه."
        : "DURANT began with an idea: creating an organized and interactive learning experience that helps students follow their progress and achieve their goals.",
    },
  ];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="durant-intro fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto bg-[#101a34] px-5 py-10 text-white"
    >
      <div className="intro-decoration" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <div className="mb-7 flex flex-col items-center">
          <div className="intro-logo flex h-20 w-20 items-center justify-center rounded-3xl border border-[#d5ad5b]/40 bg-[#d5ad5b]/10">
            <span className="text-6xl font-black text-[#e8c77e]">D</span>
          </div>

          <p className="mt-5 text-[10px] font-bold tracking-[0.5em] text-[#d5ad5b]">
            THE WORLD OF
          </p>

          <h1 className="mt-2 text-5xl font-black tracking-[0.16em] sm:text-7xl">
            DURANT
          </h1>
        </div>

        {stage < 3 ? (
          <section
            key={stage}
            className="intro-stage mx-auto flex min-h-[270px] max-w-3xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-10"
          >
            <span className="text-xs font-bold tracking-[0.25em] text-[#d5ad5b]">
              {content[stage].eyebrow}
            </span>

            <h2 className="mt-7 text-3xl font-black leading-relaxed text-[#f1d89f] sm:text-5xl">
              {content[stage].title}
            </h2>

            <div className="my-5 h-px w-24 bg-[#d5ad5b]/60" />

            <p className="max-w-xl text-sm leading-8 text-white/65 sm:text-base">
              {content[stage].description}
            </p>

            <div className="mt-9 flex gap-2">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    item === stage
                      ? "w-9 bg-[#e8c77e]"
                      : "w-3 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </section>
        ) : (
          <section className="intro-stage">
            <p className="text-xs font-bold tracking-[0.3em] text-[#d5ad5b]">
              {isArabic ? "اكتشف عالم DURANT" : "DISCOVER DURANT"}
            </p>

            <h2 className="mt-4 text-2xl font-black sm:text-4xl">
              {isArabic
                ? "كل ما تحتاجه لرحلة تعليمية أفضل"
                : "Everything for a Better Learning Journey"}
            </h2>

            <p className="mt-3 text-sm text-white/55">
              {isArabic
                ? "تعلم، أنجز، وتقدم خطوة بعد خطوة."
                : "Learn, achieve, and progress step by step."}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 text-start sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article
                  key={feature.en}
                  className="intro-feature flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d5ad5b]/10 text-2xl">
                    {feature.icon}
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-[#f1d89f]">
                      {isArabic ? feature.ar : feature.en}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-white/55">
                      {isArabic ? feature.descAr : feature.descEn}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={onEnter}
              className="intro-button mt-9 inline-flex min-h-14 w-full max-w-sm items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-[#c49a4d] via-[#f1d89f] to-[#c49a4d] px-8 py-4 font-black text-[#17213d] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              {isArabic ? "ادخل إلى عالم DURANT" : "ENTER DURANT"}
              <span className="text-xl">{isArabic ? "←" : "→"}</span>
            </button>
          </section>
        )}

        <p className="mt-8 text-[9px] font-bold tracking-[0.35em] text-white/30">
          A NEW LEARNING EXPERIENCE
        </p>
      </div>

      <style jsx global>{`
        .durant-intro {
          isolation: isolate;
        }

        .intro-decoration {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.5;
          background:
            radial-gradient(
              circle at 50% 40%,
              rgba(213, 173, 91, 0.12),
              transparent 48%
            ),
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.025),
              transparent 60%
            );
        }

        .intro-logo {
          animation: introFloat 4s ease-in-out infinite;
        }

        .intro-stage {
          animation: introAppear 650ms ease both;
        }

        .intro-feature {
          animation: introAppear 500ms ease both;
        }

        .intro-button {
          box-shadow: 0 8px 30px rgba(213, 173, 91, 0.17);
        }

        @keyframes introAppear {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes introFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-logo,
          .intro-stage,
          .intro-feature {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
