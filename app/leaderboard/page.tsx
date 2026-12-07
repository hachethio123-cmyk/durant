
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import StudentSidebar from "@/components/StudentSidebar";
import { useLanguage } from "@/components/ThemeProvider";

type XPStudent = {
  rank_number: number;
  student_name: string;
  grade: string;
  xp_points: number;
};

const gradeNames: Record<string, { ar: string; en: string }> = {
  "first-prep": { ar: "الأول الإعدادي", en: "First Preparatory" },
  "second-prep": { ar: "الثاني الإعدادي", en: "Second Preparatory" },
  "third-prep": { ar: "الثالث الإعدادي", en: "Third Preparatory" },
  "first-secondary": { ar: "الأول الثانوي", en: "First Secondary" },
  "second-secondary": { ar: "الثاني الثانوي", en: "Second Secondary" },
  "third-secondary": { ar: "الثالث الثانوي", en: "Third Secondary" },
};

const medals = [
  {
    rank: 2,
    emoji: "🥈",
    labelAr: "المركز الثاني",
    labelEn: "SECOND PLACE",
    color: "border-slate-200 bg-slate-50",
    text: "text-slate-600",
    height: "min-h-[210px]",
  },
  {
    rank: 1,
    emoji: "👑",
    labelAr: "المركز الأول",
    labelEn: "FIRST PLACE",
    color: "border-amber-300 bg-gradient-to-b from-amber-50 to-white",
    text: "text-amber-600",
    height: "min-h-[245px]",
  },
  {
    rank: 3,
    emoji: "🥉",
    labelAr: "المركز الثالث",
    labelEn: "THIRD PLACE",
    color: "border-orange-200 bg-orange-50",
    text: "text-orange-700",
    height: "min-h-[195px]",
  },
];

export default function LeaderboardPage() {
  const router = useRouter();
  const { language, languageReady } = useLanguage();
  const isArabic = language === "ar";

  const [students, setStudents] = useState<XPStudent[]>([]);
  const [gradeSlug, setGradeSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const loadLeaderboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        router.replace("/login");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("grade")
        .eq("id", authData.user.id)
        .maybeSingle();

      if (profileError || !profile?.grade) {
        setError("profile");
        setStudents([]);
        return;
      }

      const studentGrade = profile.grade;

      setGradeSlug(studentGrade);

      const { data, error: rankingError } = await supabase.rpc(
        "get_student_xp_leaderboard",
        { p_grade: studentGrade }
      );

      if (rankingError) {
        console.error("Leaderboard error:", rankingError);
        setError("ranking");
        setStudents([]);
        return;
      }

      const ranking = ((data ?? []) as XPStudent[])
        .filter(
          (student) =>
            Number.isFinite(Number(student.rank_number)) &&
            Number(student.rank_number) >= 1 &&
            Number(student.rank_number) <= 10
        )
        .sort(
          (a, b) => Number(a.rank_number) - Number(b.rank_number)
        )
        .slice(0, 10);

      setStudents(ranking);
    } catch (err) {
      console.error("Leaderboard loading error:", err);
      setError("ranking");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (!languageReady) return;
    void loadLeaderboard();
  }, [languageReady, loadLeaderboard, retry]);

  const formatXP = (value: number) =>
    Number(value || 0).toLocaleString(isArabic ? "ar-EG" : "en-US");

  const gradeName =
    gradeNames[gradeSlug]?.[isArabic ? "ar" : "en"] ??
    (isArabic ? "صفك الدراسي" : "Your grade");

  const topThree = medals.map((medal) => ({
    ...medal,
    student: students.find(
      (student) => Number(student.rank_number) === medal.rank
    ),
  }));

  const remainingStudents = students.filter(
    (student) => Number(student.rank_number) > 3
  );

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen min-w-0 bg-[#f1f3fb] text-[#17213d]"
    >
      <StudentSidebar />

      <main className="min-w-0 px-3 pb-12 pt-20 sm:px-6 lg:ps-72 lg:pt-8">
        <div className="mx-auto max-w-[1250px]">

          {/* HEADER */}
          <header className="relative mb-7 overflow-hidden rounded-[28px] bg-[#17213d] p-6 text-white shadow-xl sm:p-9">
            <div className="pointer-events-none absolute -end-16 -top-24 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -start-12 h-56 w-56 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative">
              <Link
                href="/dashboard"
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-white/80 transition hover:bg-white/20"
              >
                {isArabic ? "→ العودة للوحة التحكم" : "← Back to Dashboard"}
              </Link>

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-black tracking-[0.25em] text-blue-300">
                    DURANT STUDENT CHAMPIONS
                  </p>

                  <h1 className="mt-3 text-3xl font-black sm:text-4xl">
                    {isArabic ? "أفضل 10 طلاب" : "TOP 10 STUDENTS"}
                  </h1>

                  <p className="mt-3 text-sm font-medium text-blue-100/70">
                    {isArabic
                      ? `أبطال ${gradeName} حسب نقاط الخبرة`
                      : `The champions of ${gradeName} ranked by XP`}
                  </p>
                </div>

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[26px] border border-white/15 bg-white/10 text-5xl shadow-inner">
                  🏆
                </div>
              </div>
            </div>
          </header>

          {/* RANKING INTRO */}
          <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">
                {isArabic ? "منصة الأبطال" : "Champions Hall"}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {isArabic
                  ? "ترتيب حقيقي يتحدث من بيانات المنصة"
                  : "Real ranking powered by platform data"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              disabled={loading}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-black text-[#17213d] shadow-sm transition hover:border-blue-300 hover:bg-blue-50 disabled:opacity-50"
            >
              {loading
                ? isArabic ? "جارٍ التحديث..." : "Loading..."
                : isArabic ? "↻ تحديث الترتيب" : "↻ Refresh ranking"}
            </button>
          </section>

          {/* LOADING */}
          {loading ? (
            <div className="rounded-[26px] border border-slate-200 bg-white p-6">
              <div className="mb-6 h-5 w-40 animate-pulse rounded-lg bg-slate-100" />
              <div className="grid grid-cols-3 items-end gap-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className={`animate-pulse rounded-2xl bg-slate-100 ${
                      item === 2 ? "h-56" : "h-44"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-7 space-y-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-16 animate-pulse rounded-xl bg-slate-100"
                  />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="rounded-[26px] border border-red-100 bg-white p-8 text-center shadow-sm">
              <div className="text-5xl">⚠️</div>
              <h2 className="mt-4 text-lg font-black">
                {isArabic
                  ? "لم نتمكن من تحميل الترتيب"
                  : "Unable to load ranking"}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {error === "profile"
                  ? isArabic
                    ? "لم نتمكن من تحديد صفك الدراسي. تأكد من بيانات حسابك."
                    : "We could not identify your grade. Check your profile."
                  : isArabic
                    ? "حدث خطأ أثناء تحميل بيانات الترتيب. حاول مرة أخرى."
                    : "An error occurred while loading the ranking. Try again."}
              </p>
              <button
                onClick={() => setRetry((value) => value + 1)}
                className="mt-5 rounded-xl bg-[#17213d] px-6 py-3 text-sm font-black text-white transition hover:bg-[#26395f]"
              >
                {isArabic ? "إعادة المحاولة" : "Try again"}
              </button>
            </div>
          ) : students.length === 0 ? (
            <div className="rounded-[26px] border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <div className="text-6xl">🏅</div>
              <h2 className="mt-5 text-xl font-black">
                {isArabic ? "المنافسة على وشك البداية!" : "The competition is about to begin!"}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                {isArabic
                  ? "لا يوجد ترتيب متاح لهذا الصف حتى الآن. ابدأ رحلتك التعليمية واجمع نقاط الخبرة!"
                  : "No ranking is available for this grade yet. Start learning and earn experience points!"}
              </p>
              <Link
                href="/dashboard"
                className="mt-6 inline-flex rounded-xl bg-[#17213d] px-6 py-3 text-sm font-black text-white transition hover:bg-[#26395f]"
              >
                {isArabic ? "ابدأ التعلم" : "Start learning"}
              </Link>
            </div>
          ) : (
            <>
              {/* TOP THREE */}
              <section className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm sm:p-7">
                <div className="mb-7 text-center">
                  <p className="text-[10px] font-black tracking-[0.2em] text-blue-600">
                    THE ELITE THREE
                  </p>
                  <h2 className="mt-2 text-xl font-black sm:text-2xl">
                    {isArabic ? "أبطال الصف المتوجون" : "The Crowned Champions"}
                  </h2>
                </div>

                <div className="mx-auto grid max-w-3xl grid-cols-3 items-end gap-2 sm:gap-5">
                  {topThree.map((item) => (
                    <div
                      key={item.rank}
                      className={`relative flex min-w-0 flex-col items-center justify-between rounded-2xl border p-3 text-center shadow-sm transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-5 ${item.color} ${item.height}`}
                    >
                      <div className="text-3xl sm:text-5xl">
                        {item.emoji}
                      </div>

                      <div className="mt-3 w-full min-w-0">
                        <p className={`text-[9px] font-black sm:text-xs ${item.text}`}>
                          {isArabic ? item.labelAr : item.labelEn}
                        </p>

                        <p className="mt-3 truncate text-[10px] font-black text-[#17213d] sm:text-sm">
                          {item.student?.student_name ??
                            (isArabic ? "بانتظار البطل" : "Awaiting champion")}
                        </p>

                        <p className={`mt-3 text-base font-black sm:text-2xl ${item.text}`}>
                          {item.student
                            ? formatXP(item.student.xp_points)
                            : "—"}
                        </p>

                        <p className="mt-1 text-[9px] font-black tracking-widest text-slate-400">
                          XP
                        </p>
                      </div>

                      <div className="mt-3 rounded-full bg-white/80 px-3 py-1 text-[10px] font-black text-slate-500">
                        #{item.rank}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* REMAINING STUDENTS */}
              {remainingStudents.length > 0 && (
                <section className="mt-6 overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
                  <div className="border-b border-slate-100 p-5 sm:p-6">
                    <p className="text-[10px] font-black tracking-[0.2em] text-blue-600">
                      RANKING TABLE
                    </p>
                    <h2 className="mt-2 text-lg font-black">
                      {isArabic ? "قائمة أفضل الطلاب" : "Top Students Ranking"}
                    </h2>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {remainingStudents.map((student) => (
                      <div
                        key={`${student.rank_number}-${student.student_name}`}
                        className="flex min-w-0 items-center gap-3 px-4 py-4 transition hover:bg-slate-50 sm:gap-5 sm:px-6"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-black text-slate-600">
                          {student.rank_number}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-black text-[#17213d]">
                            {student.student_name}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {isArabic ? "المركز" : "Rank"} #{student.rank_number}
                          </p>
                        </div>

                        <div className="shrink-0 text-end">
                          <p className="text-sm font-black text-blue-700 sm:text-base">
                            {formatXP(student.xp_points)}
                          </p>
                          <p className="text-[9px] font-black tracking-widest text-slate-400">
                            XP
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* FOOTER */}
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-center">
                <p className="text-sm font-black text-[#17213d]">
                  {isArabic
                    ? "كل نقطة خبرة تقربك من القمة!"
                    : "Every XP point brings you closer to the top!"}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {isArabic
                    ? "واصل التعلم، أكمل الدروس، وشارك في التحديات."
                    : "Keep learning, complete lessons, and join challenges."}
                </p>
                <Link
                  href="/dashboard"
                  className="mt-4 inline-flex rounded-xl bg-[#17213d] px-6 py-3 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-[#26395f]"
                >
                  {isArabic ? "العودة إلى رحلتي التعليمية" : "Back to my learning journey"}
                </Link>
              </div>
            </>
          )}

          <footer className="mt-8 pb-4 text-center text-[10px] font-bold text-slate-400">
            DURANT • LEARN. GROW. ACHIEVE.
          </footer>
        </div>
      </main>
    </div>
  );
}
