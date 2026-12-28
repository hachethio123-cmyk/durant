
"use client";

import { useEffect, useState } from "react";

type DurantWelcomeProps = {
  onEnter: () => void;
  language: "ar" | "en";
};

const scenes = [
  {
    arTop: "معلمنا وصاحب الرؤية التعليمية",
    arTitle: "الأستاذ أمير عبد الناصر",
    arBottom: "التاريخ والدراسات الاجتماعية",
    enTop: "OUR TEACHER & EDUCATIONAL VISION",
    enTitle: "Mr. Amir Abdel Nasser",
    enBottom: "History & Social Studies",
  },
  {
    arTop: "إنشاء وتطوير",
    arTitle: "محمد سامح فريد",
    arBottom: "تصميم وبرمجة منصة DURANT التعليمية",
    enTop: "CREATED & DEVELOPED BY",
    enTitle: "Mohamed Sameh Farid",
    enBottom: "Design and development of DURANT",
  },
  {
    arTop: "كل رحلة عظيمة تبدأ بفكرة",
    arTitle: "ومن هنا بدأت DURANT",
    arBottom:
      "منصة تعليمية تجمع المعرفة والتفاعل، وتساعد الطالب على متابعة تقدمه.",
    enTop: "EVERY GREAT JOURNEY STARTS WITH AN IDEA",
    enTitle: "The DURANT Journey",
    enBottom:
      "An educational platform built to make learning interactive and organized.",
  },
];

const features = [
  ["📚", "الدروس التعليمية", "Learning Lessons"],
  ["📝", "الاختبارات والتقييم", "Tests & Assessment"],
  ["🏆", "الإنجازات والمستويات", "Achievements & Levels"],
  ["🪙", "العملات والمكافآت", "Coins & Rewards"],
  ["📊", "متابعة التقدم", "Learning Progress"],
  ["🌍", "عالم تعليمي تفاعلي", "Interactive Learning World"],
];

const letters = ["D", "U", "R", "A", "N", "T"];

export default function DurantWelcome({
  onEnter,
  language,
}: DurantWelcomeProps) {
  const isArabic = language === "ar";

  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (stage >= scenes.length) return;

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3400);

    const nextTimer = window.setTimeout(() => {
      setStage((current) => current + 1);
      setVisible(true);
    }, 4100);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(nextTimer);
    };
  }, [stage]);

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="durant-cinematic fixed inset-0 z-[99999] flex min-h-screen items-center justify-center overflow-y-auto bg-[#101a34] px-5 py-10 text-white"
    >
      <div className="cinema-background" aria-hidden="true" />

      <div className="cinema-content relative z-10 mx-auto w-full max-w-5xl text-center">

        {/* CINEMATIC BRAND INTRO */}

        <div className="cinema-brand mb-9">
          <div className="cinema-logo mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] border border-[#e8c77e]/40 bg-[#e8c77e]/10">
            <span className="cinema-first-letter text-7xl font-black text-[#e8c77e]">
              D
            </span>
            <span className="cinema-logo-ring" />
          </div>

          <p className="cinema-world mt-6 text-[10px] font-bold tracking-[0.55em] text-[#d5ad5b]">
            THE WORLD OF
          </p>

          <h1
  dir="ltr"
  lang="en"
  style={{ direction: "ltr", unicodeBidi: "isolate" }}
  className="cinema-wordmark mt-3 text-5xl font-black tracking-[0.16em] sm:text-7xl"
  aria-label="DURANT"
          >
            {letters.map((letter, index) => (
              <span
                key={letter}
                className="cinema-letter"
                style={{ animationDelay: `${850 + index * 170}ms` }}
              >
                {letter}
              </span>
            ))}
          </h1>

          <div className="cinema-brand-line mx-auto mt-5 h-px w-32" />
        </div>

        {/* INTRO SCENES */}

        {stage < scenes.length ? (
          <section className="cinema-scene mx-auto flex min-h-[290px] max-w-4xl flex-col items-center justify-center px-3">
            <div className="cinema-line mb-7 h-px w-24 bg-[#d5ad5b]/70" />

            <div
              className={`cinema-text-group ${
                visible ? "cinema-visible" : "cinema-hidden"
              }`}
            >
              <p className="cinema-top text-xs font-bold tracking-[0.3em] text-[#d5ad5b] sm:text-sm">
                {isArabic ? scenes[stage].arTop : scenes[stage].enTop}
              </p>

              <div className="cinema-title-wrap mx-auto mt-6 w-fit max-w-full">
                <h2 className="cinema-title text-3xl font-black leading-relaxed text-white sm:text-5xl md:text-6xl">
                  {isArabic ? scenes[stage].arTitle : scenes[stage].enTitle}
                </h2>

                <div className="cinema-light-track">
                  <div className="cinema-light-beam" />
                </div>
              </div>

              <p className="cinema-bottom mt-6 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                {isArabic
                  ? scenes[stage].arBottom
                  : scenes[stage].enBottom}
              </p>
            </div>

            <div className="cinema-line mt-8 h-px w-24 bg-[#d5ad5b]/70" />
          </section>
        ) : (
          <section className="cinema-finale">
            <p className="text-xs font-bold tracking-[0.3em] text-[#d5ad5b]">
              {isArabic ? "اكتشف عالم DURANT" : "DISCOVER DURANT"}
            </p>

            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              {isArabic
                ? "كل إمكانياتك في مكان واحد"
                : "Everything in One Place"}
            </h2>

            <div className="mx-auto mt-9 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(([icon, ar, en], index) => (
                <div
                  key={en}
                  className="cinema-feature flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-start"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <span className="text-3xl">{icon}</span>
                  <span className="text-sm font-bold text-[#f1d89f]">
                    {isArabic ? ar : en}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-9 text-lg font-bold text-white/80">
              {isArabic ? "رحلتك تبدأ الآن" : "Your Journey Starts Now"}
            </p>

            <button
              type="button"
              onClick={onEnter}
              className="cinema-enter mt-6 min-h-14 w-full max-w-sm rounded-2xl bg-gradient-to-r from-[#c49a4d] via-[#f1d89f] to-[#c49a4d] px-8 py-4 font-black text-[#17213d]"
            >
              {isArabic ? "ادخل إلى عالم DURANT ←" : "ENTER DURANT →"}
            </button>
          </section>
        )}

        {/* SKIP */}

        {stage < scenes.length && (
          <div className="cinema-skip-wrap mt-8 flex items-center justify-center gap-3">
            <div className="cinema-skip-track">
              <div key={stage} className="cinema-skip-progress" />
            </div>

            <button
              type="button"
              onClick={onEnter}
              className="cinema-skip-button"
              aria-label={isArabic ? "تخطي المقدمة" : "Skip intro"}
            >
              {isArabic ? "تخطي" : "SKIP"}
              <span>»</span>
            </button>
          </div>
        )}

        {/* SCENE INDICATOR */}

        <div className="mt-5 flex justify-center gap-2">
          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className={`h-1 rounded-full transition-all duration-500 ${
                item === stage
                  ? "w-9 bg-[#e8c77e]"
                  : "w-3 bg-white/20"
              }`}
            />
          ))}
        </div>

        <p className="mt-6 text-[9px] font-bold tracking-[0.4em] text-white/30">
          A NEW LEARNING EXPERIENCE
        </p>
      </div>

      <style jsx global>{`
        .durant-cinematic {
          isolation: isolate;
        }

        .cinema-background {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(
              ellipse at 50% 28%,
              rgba(213, 173, 91, 0.13),
              transparent 52%
            ),
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.025),
              transparent 65%
            );
        }

        /* LOGO REVEAL */

        .cinema-logo {
          position: relative;
          overflow: hidden;
          animation: logoAppear 900ms cubic-bezier(.2,.8,.2,1) both;
        }

        .cinema-first-letter {
          animation: firstLetter 800ms 150ms cubic-bezier(.2,.8,.2,1) both;
        }

        .cinema-logo-ring {
          position: absolute;
          inset: -1px;
          border: 1px solid rgba(232,199,126,.65);
          border-radius: inherit;
          animation: ringReveal 1.3s 350ms ease-out both;
          pointer-events: none;
        }

        .cinema-world {
          opacity: 0;
          animation: simpleReveal 650ms 650ms ease forwards;
        }

        .cinema-letter {
          display: inline-block;
          opacity: 0;
          transform: translateY(18px);
          animation: letterReveal 600ms cubic-bezier(.2,.8,.2,1) forwards;
          color: #fff;
        }

        .cinema-letter:first-child {
          color: #e8c77e;
        }

        .cinema-brand-line {
          background: linear-gradient(
            90deg,
            transparent,
            #c49a4d,
            #fff0be,
            #c49a4d,
            transparent
          );
          transform: scaleX(0);
          animation: lineExpand 800ms 1.7s ease forwards;
        }

        /* SCENES */

        .cinema-text-group {
          width: 100%;
          transition:
            opacity 500ms ease,
            transform 600ms cubic-bezier(.22,.8,.25,1);
        }

        .cinema-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .cinema-hidden {
          opacity: 0;
          transform: translateY(-15px);
          pointer-events: none;
        }

        .cinema-visible .cinema-top {
          animation: textEnter 650ms ease both;
        }

        .cinema-visible .cinema-title {
          animation: titleEnter 750ms 70ms ease both;
        }

        .cinema-visible .cinema-bottom {
          animation: textEnter 750ms 140ms ease both;
        }

        .cinema-title-wrap {
          position: relative;
          padding-bottom: 17px;
        }

        .cinema-light-track {
          position: relative;
          height: 2px;
          width: 100%;
          max-width: 460px;
          margin: 12px auto 0;
          overflow: hidden;
          border-radius: 99px;
          background: rgba(213, 173, 91, 0.12);
        }

        .cinema-light-beam {
          position: absolute;
          inset-block: 0;
          left: 0;
          width: 35%;
          border-radius: 99px;
          background: linear-gradient(
            90deg,
            transparent,
            #c49a4d,
            #fff3c4,
            #e8c77e,
            transparent
          );
          animation: goldenSweep 2.8s ease-in-out infinite;
        }

        .cinema-line {
          animation: lineReveal 800ms ease both;
        }

        /* SKIP */

        .cinema-skip-wrap {
          direction: ltr;
        }

        .cinema-skip-track {
          width: 150px;
          height: 3px;
          overflow: hidden;
          border-radius: 20px;
          background: rgba(255,255,255,.15);
        }

        .cinema-skip-progress {
          width: 100%;
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(
            90deg,
            #c49a4d,
            #fff3c4,
            #e8c77e
          );
          transform: scaleX(0);
          transform-origin: left;
          animation: skipProgress 4.1s linear forwards;
        }

        .cinema-skip-button {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border: 1px solid rgba(232,199,126,.4);
          border-radius: 30px;
          color: #e8c77e;
          font-size: 11px;
          font-weight: 900;
          background: rgba(213,173,91,.08);
          cursor: pointer;
          transition: background 180ms ease, transform 180ms ease;
        }

        .cinema-skip-button:hover {
          background: rgba(213,173,91,.2);
          transform: translateY(-2px);
        }

        .cinema-skip-button:active {
          transform: scale(.95);
        }

        /* FINALE */

        .cinema-finale {
          animation: sceneEnter 700ms ease both;
        }

        .cinema-feature {
          opacity: 0;
          animation: featureEnter 550ms ease forwards;
        }

        .cinema-enter {
          box-shadow: 0 8px 26px rgba(213, 173, 91, 0.2);
          animation: buttonReveal 700ms 300ms ease both;
          transition: transform 180ms ease, box-shadow 180ms ease;
        }

        .cinema-enter:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(213, 173, 91, 0.3);
        }

        /* KEYFRAMES */

        @keyframes logoAppear {
          from {
            opacity: 0;
            transform: translateY(18px) scale(.88);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes firstLetter {
          from {
            opacity: 0;
            transform: scale(.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes ringReveal {
          from {
            opacity: 0;
            transform: scale(.7);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes simpleReveal {
          to {
            opacity: 1;
          }
        }

        @keyframes letterReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes lineExpand {
          to {
            transform: scaleX(1);
          }
        }

        @keyframes skipProgress {
          to {
            transform: scaleX(1);
          }
        }

        @keyframes goldenSweep {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(390%);
          }
        }

        @keyframes textEnter {
          from {
            opacity: 0;
            transform: translateY(13px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes titleEnter {
          from {
            opacity: 0;
            transform: translateY(16px) scale(.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes lineReveal {
          from {
            opacity: 0;
            transform: scaleX(.2);
          }
          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes featureEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes buttonReveal {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes sceneEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cinema-cinematic *,
          .cinema-logo,
          .cinema-first-letter,
          .cinema-logo-ring,
          .cinema-world,
          .cinema-letter,
          .cinema-brand-line,
          .cinema-text-group,
          .cinema-top,
          .cinema-title,
          .cinema-bottom,
          .cinema-line,
          .cinema-finale,
          .cinema-feature,
          .cinema-enter,
          .cinema-light-beam,
          .cinema-skip-progress {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </main>
  );
}
