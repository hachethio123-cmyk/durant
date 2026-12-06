
"use client";

import { useState } from "react";

type Civilization = {
  continent: string;
  civilization: string;
  icon: string;
  position: string;
};

const civilizations: Civilization[] = [
  {
    continent: "أفريقيا",
    civilization: "الحضارة المصرية القديمة",
    icon: "𓂀",
    position: "top-[2%] left-[5%]",
  },
  {
    continent: "آسيا",
    civilization: "حضارة بلاد الرافدين",
    icon: "𒀭",
    position: "top-[2%] right-[5%]",
  },
  {
    continent: "أوروبا",
    civilization: "الحضارة اليونانية",
    icon: "🏛️",
    position: "top-[43%] right-[-2%]",
  },
  {
    continent: "أمريكا الشمالية",
    civilization: "حضارة المايا",
    icon: "☀️",
    position: "bottom-[2%] right-[5%]",
  },
  {
    continent: "أمريكا الجنوبية",
    civilization: "حضارة الإنكا",
    icon: "⛰️",
    position: "bottom-[2%] left-[5%]",
  },
  {
    continent: "أستراليا",
    civilization: "حضارات السكان الأصليين",
    icon: "🌏",
    position: "top-[43%] left-[-2%]",
  },
];

export default function DurantWorldExperience({
  isArabic,
}: {
  isArabic: boolean;
}) {
  const [active, setActive] = useState(0);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative isolate my-10 overflow-hidden rounded-[32px] border border-slate-200 bg-[#101b36] px-4 py-10 text-white shadow-2xl sm:px-8"
    >
      <style jsx>{`
        @keyframes worldSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes orbitFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes starPulse {
          0%, 100% {
            opacity: .35;
            transform: scale(.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        @keyframes globeGlow {
          0%, 100% {
            box-shadow: 0 0 35px rgba(56, 189, 248, .16),
                        0 0 90px rgba(59, 130, 246, .12);
          }
          50% {
            box-shadow: 0 0 55px rgba(56, 189, 248, .35),
                        0 0 120px rgba(59, 130, 246, .24);
          }
        }

        .world-spin {
          animation: worldSpin 36s linear infinite;
          transform-origin: center;
        }

        .world-glow {
          animation: globeGlow 5s ease-in-out infinite;
        }

        .world-float {
          animation: orbitFloat 5s ease-in-out infinite;
        }

        .world-star {
          animation: starPulse 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .world-spin,
          .world-glow,
          .world-float,
          .world-star {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="world-star absolute h-1 w-1 rounded-full bg-sky-200"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 7) * 0.4}s`,
            }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
      </div>

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-8 max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-sky-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          DURANT WORLD EXPERIENCE
        </div>

        <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
          {isArabic ? (
            <>
              العالم بين <span className="text-sky-300">يديك</span>
            </>
          ) : (
            <>
              The World in <span className="text-sky-300">Your Hands</span>
            </>
          )}
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
          {isArabic
            ? "رحلة بين القارات والحضارات التي صنعت تاريخ البشرية."
            : "Explore the continents and civilizations that shaped human history."}
        </p>
      </div>

      {/* Globe */}
      <div className="relative z-10 mx-auto flex min-h-[390px] max-w-3xl items-center justify-center sm:min-h-[470px]">
        <div className="relative aspect-square w-[min(72vw,340px)] sm:w-[390px]">

          {/* Orbit rings */}
          <div className="absolute inset-[-12%] rounded-full border border-sky-300/20" />
          <div className="absolute inset-[-22%] rounded-full border border-dashed border-sky-200/15" />
          <div className="absolute inset-[-31%] rounded-full border border-blue-300/10" />

          {/* Globe sphere */}
          <div className="world-glow absolute inset-0 overflow-hidden rounded-full border border-sky-200/30 bg-gradient-to-br from-sky-400 via-blue-700 to-[#07152e]">

            {/* Rotating globe surface */}
            <div className="world-spin absolute inset-0">
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="ocean" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="55%" stopColor="#155eaa" />
                    <stop offset="100%" stopColor="#08254e" />
                  </linearGradient>
                  <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#bbf7d0" />
                    <stop offset="100%" stopColor="#34d399" />
                  </linearGradient>
                  <clipPath id="globeClip">
                    <circle cx="200" cy="200" r="198" />
                  </clipPath>
                </defs>

                <g clipPath="url(#globeClip)">
                  <rect width="400" height="400" fill="url(#ocean)" />

                  {/* Latitude */}
                  <ellipse cx="200" cy="200" rx="198" ry="65" stroke="#bae6fd" strokeOpacity=".3" />
                  <ellipse cx="200" cy="200" rx="198" ry="130" stroke="#bae6fd" strokeOpacity=".25" />
                  <ellipse cx="200" cy="200" rx="95" ry="198" stroke="#bae6fd" strokeOpacity=".3" />
                  <ellipse cx="200" cy="200" rx="155" ry="198" stroke="#bae6fd" strokeOpacity=".2" />

                  {/* Longitude */}
                  <path d="M0 200 H400 M200 0 V400" stroke="#bae6fd" strokeOpacity=".2" />

                  {/* North America */}
                  <path
                    d="M38 80 L75 48 L119 55 L139 83 L127 111 L108 126 L98 158 L73 151 L57 125 L37 115 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* South America */}
                  <path
                    d="M118 179 L153 185 L166 214 L156 247 L147 281 L132 322 L119 293 L112 257 L99 222 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* Europe */}
                  <path
                    d="M184 91 L215 77 L239 91 L234 112 L214 125 L194 116 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* Africa */}
                  <path
                    d="M193 132 L233 127 L258 153 L246 194 L230 236 L207 252 L190 220 L180 179 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* Asia */}
                  <path
                    d="M236 74 L282 54 L334 68 L365 102 L345 133 L315 142 L288 128 L265 151 L240 123 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* India / Southeast Asia */}
                  <path
                    d="M270 145 L292 151 L300 180 L284 199 L270 173 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* Australia */}
                  <path
                    d="M306 244 L342 235 L367 254 L355 283 L321 287 L301 269 Z"
                    fill="url(#land)"
                    stroke="#d1fae5"
                    strokeWidth="2"
                  />

                  {/* Atmosphere */}
                  <circle cx="200" cy="200" r="194" stroke="#bae6fd" strokeWidth="5" strokeOpacity=".5" />
                </g>
              </svg>
            </div>

            {/* Light reflection */}
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/25" />
          </div>

          {/* Center label */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="rounded-2xl border border-white/20 bg-slate-950/30 px-4 py-2 text-center shadow-xl backdrop-blur-md">
              <div className="text-lg font-black tracking-[0.25em] text-white">
                DURANT
              </div>
              <div className="text-[9px] font-bold tracking-[0.3em] text-sky-200">
                EXPLORE HISTORY
              </div>
            </div>
          </div>
        </div>

        {/* Civilization cards */}
        <div className="pointer-events-none absolute inset-0">
          {civilizations.map((item, index) => (
            <div
              key={item.continent}
              className={`world-float absolute ${item.position} max-w-[145px] rounded-xl border border-sky-200/20 bg-[#152747]/90 px-3 py-2 shadow-xl backdrop-blur-md sm:max-w-[175px]`}
              style={{ animationDelay: `${index * 0.45}s` }}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{item.icon}</span>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold text-sky-300 sm:text-xs">
                    {item.continent}
                  </div>
                  <div className="mt-1 text-[10px] font-black leading-4 text-white sm:text-xs">
                    {item.civilization}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Civilization selector */}
      <div className="relative z-10 mx-auto mt-7 max-w-2xl">
        <p className="mb-4 text-center text-xs font-bold text-sky-200">
          {isArabic ? "اكتشف حضارات العالم" : "DISCOVER WORLD CIVILIZATIONS"}
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {civilizations.map((item, index) => (
            <button
              key={item.continent}
              type="button"
              onClick={() => setActive(index)}
              className={`rounded-full border px-3 py-2 text-xs font-bold transition-all duration-300 ${
                active === index
                  ? "border-sky-300 bg-sky-300 text-slate-950 shadow-lg shadow-sky-300/20"
                  : "border-white/15 bg-white/5 text-slate-200 hover:border-sky-300/50 hover:bg-white/10"
              }`}
            >
              {item.icon} {item.continent}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-sky-200/15 bg-white/5 p-4 text-center backdrop-blur-md">
          <div className="text-xs font-bold text-sky-300">
            {civilizations[active].continent}
          </div>
          <div className="mt-2 text-lg font-black text-white">
            {civilizations[active].civilization}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 text-center text-[10px] font-bold tracking-[0.25em] text-slate-400">
        LEARN THE PAST · EXPLORE THE WORLD · BUILD THE FUTURE
      </div>
    </section>
  );
}
