
"use client";

import { useState } from "react";

type Props = {
  isArabic: boolean;
};

export default function DurantWorldExperience({ isArabic }: Props) {
  const [isExploring, setIsExploring] = useState(false);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate my-7 overflow-hidden rounded-[30px] border border-[#26395f] bg-[#101a35] px-5 py-7 text-white shadow-[0_22px_60px_rgba(15,23,42,0.16)] sm:px-8 sm:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(59,130,246,.35), transparent 32%), radial-gradient(circle at 85% 80%, rgba(99,102,241,.3), transparent 35%)",
        }}
      />

      <div className="relative z-10 grid items-center gap-7 md:grid-cols-[1fr_1fr]">
        <div className="order-2 min-w-0 md:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[9px] font-black tracking-[0.22em] text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.9)]" />
            DURANT WORLD
          </div>

          <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
            {isArabic
              ? "العالم بين يديك."
              : "The world is in your hands."}
          </h2>

          <p className="mt-3 max-w-lg text-xs leading-7 text-blue-100/70 sm:text-sm">
            {isArabic
              ? "كل مكان على الخريطة يحمل حكاية، وكل معلومة جديدة تفتح لك أفقًا أوسع. ابدأ رحلتك واكتشف العالم بعين طالب لا يتوقف عن التعلم."
              : "Every place on the map has a story. Every new fact opens a wider horizon. Begin your journey and explore the world with a learner's curiosity."}
          </p>

          <button
            type="button"
            aria-pressed={isExploring}
            onClick={() => setIsExploring((value) => !value)}
            className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-5 py-3 text-xs font-black text-cyan-100 shadow-lg shadow-cyan-950/20 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {isExploring
              ? isArabic
                ? "أوقف الاستكشاف"
                : "Pause exploration"
              : isArabic
                ? "ابدأ الاستكشاف"
                : "Start exploring"}
            <span aria-hidden="true" className="text-lg">
              {isExploring ? "Ⅱ" : "↗"}
            </span>
          </button>

          <p className="mt-4 text-[9px] font-bold tracking-[0.2em] text-blue-200/40">
            LEARN • EXPLORE • DISCOVER
          </p>
        </div>

        <div className="order-1 flex min-h-[260px] items-center justify-center md:order-2">
          <div className="relative flex h-[250px] w-[250px] items-center justify-center sm:h-[290px] sm:w-[290px]">
            <div className="absolute inset-2 rounded-full border border-cyan-200/10" />
            <div className="absolute inset-0 rounded-full border border-dashed border-blue-200/15" />
            <div className="absolute inset-[-9px] rotate-[-24deg] rounded-full border border-cyan-300/20" />
            <div className="absolute inset-[-17px] rotate-[35deg] rounded-full border border-blue-300/10" />

            <div
              className={`relative h-[205px] w-[205px] overflow-hidden rounded-full border border-cyan-100/30 bg-[radial-gradient(circle_at_32%_25%,#356e9d_0%,#173d68_38%,#0b1b38_76%)] shadow-[inset_-22px_-15px_35px_rgba(0,0,0,.55),0_0_55px_rgba(34,211,238,.16)] sm:h-[235px] sm:w-[235px] ${
                isExploring ? "animate-[spin_16s_linear_infinite]" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent 0px, transparent 27px, rgba(125,211,252,.24) 28px, transparent 29px), repeating-linear-gradient(90deg, transparent 0px, transparent 27px, rgba(125,211,252,.2) 28px, transparent 29px)",
                }}
              />

              <svg
                viewBox="0 0 240 240"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label={isArabic ? "رسم توضيحي للكرة الأرضية" : "Illustration of planet Earth"}
              >
                <defs>
                  <clipPath id="durant-world-clip">
                    <circle cx="120" cy="120" r="118" />
                  </clipPath>
                  <linearGradient id="durant-land" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#a7f3d0" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>

                <g clipPath="url(#durant-world-clip)" fill="url(#durant-land)" opacity=".88">
                  <path d="M25 55 43 39 65 35 77 46 96 48 103 64 91 75 82 91 65 96 58 116 43 108 39 91 27 83Z" />
                  <path d="M78 119 94 126 103 145 98 166 89 185 80 174 75 151 68 137Z" />
                  <path d="M112 48 132 37 153 42 164 53 185 54 203 69 195 83 177 81 168 96 151 91 143 107 127 99 118 82 104 75Z" />
                  <path d="M132 108 151 101 169 111 174 132 163 153 153 178 138 171 129 151 119 130Z" />
                  <path d="M185 155 204 151 217 165 208 181 190 177Z" />
                  <path d="M24 135 39 128 48 139 43 151 29 153Z" />
                  <path d="M99 24 109 17 119 23 114 34Z" />
                </g>

                <g
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="1"
                  opacity=".27"
                >
                  <ellipse cx="120" cy="120" rx="48" ry="118" />
                  <ellipse cx="120" cy="120" rx="88" ry="118" />
                  <ellipse cx="120" cy="120" rx="118" ry="42" />
                  <ellipse cx="120" cy="120" rx="118" ry="80" />
                  <path d="M2 120h236M120 2v236" />
                </g>

                <circle cx="120" cy="120" r="117" fill="none" stroke="#a5f3fc" strokeOpacity=".35" />
              </svg>

              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/10 to-transparent" />
            </div>

            <span className="absolute right-[13%] top-[18%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_15px_4px_rgba(103,232,249,.65)]" />
            <span className="absolute bottom-[18%] left-[13%] h-1.5 w-1.5 rounded-full bg-blue-200 shadow-[0_0_13px_3px_rgba(147,197,253,.65)]" />
            <span className="absolute left-[22%] top-[12%] h-1 w-1 rounded-full bg-white/80" />
            <span className="absolute bottom-[12%] right-[25%] h-1 w-1 rounded-full bg-white/70" />

            <div className="absolute -bottom-1 rounded-full border border-white/10 bg-[#172746]/90 px-4 py-2 text-[9px] font-black tracking-[0.22em] text-cyan-100 shadow-xl backdrop-blur">
              EARTH • DURANT
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
