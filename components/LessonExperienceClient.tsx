"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/components/ThemeProvider";

type Lesson = {
  id: string;
  unit_id: string;
  title_ar: string;
  title_en: string | null;
  duration_minutes: number | null;
  video_url: string | null;
  attachment_url: string | null;
};

function getVideoEmbed(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host.endsWith("youtube.com")) {
      const id =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1];

      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host.endsWith("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id && /^\d+$/.test(id)
        ? `https://player.vimeo.com/video/${id}`
        : null;
    }

    return null;
  } catch {
    return null;
  }
}

export default function LessonExperienceClient({
  lessonId,
  gradeSlug,
  subjectKey,
  mode = "details",
}: {
  lessonId: string;
  gradeSlug: string;
  subjectKey: string;
  mode?: "details" | "watch";
}) {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const t = (ar: string, en: string) => isArabic ? ar : en;
  const title = lesson
    ? (isArabic ? lesson.title_ar : lesson.title_en || lesson.title_ar)
    : "";

  useEffect(() => {
    let active = true;

    async function loadLesson() {
      setLoading(true);
      setError("");

      const { data, error: queryError } = await supabase
        .from("lessons")
        .select(
          "id, unit_id, title_ar, title_en, duration_minutes, video_url, attachment_url"
        )
        .eq("id", lessonId)
        .eq("is_published", true)
        .maybeSingle();

      if (!active) return;

      if (queryError || !data) {
        setError(
          t(
            "تعذر تحميل الدرس. تأكد من اتصالك بالإنترنت أو صلاحية الوصول.",
            "Could not load this lesson. Check your connection or access permissions."
          )
        );
        setLesson(null);
      } else {
        setLesson(data as Lesson);
      }

      setLoading(false);
    }

    loadLesson();

    return () => {
      active = false;
    };
  }, [lessonId, language]);

  const basePath =
    `/grades/${gradeSlug}/subjects/${subjectKey}/lessons/${lessonId}`;

  const embedUrl = lesson?.video_url
    ? getVideoEmbed(lesson.video_url)
    : null;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f3f5fa] px-4 py-8 text-[#17213d] sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/grades/${gradeSlug}/subjects/${subjectKey}`}
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#315caa] transition hover:bg-blue-50"
        >
          <span>{isArabic ? "→" : "←"}</span>
          {t("العودة إلى المادة", "Back to subject")}
        </Link>

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
            <p className="text-sm font-bold text-slate-500">
              {t("جاري تحميل الدرس...", "Loading lesson...")}
            </p>
          </div>
        ) : error || !lesson ? (
          <div className="rounded-3xl border border-red-100 bg-white p-8 text-center">
            <p className="font-bold text-red-600">
              {error || t("الدرس غير متاح حاليا.", "This lesson is unavailable.")}
            </p>
          </div>
        ) : (
          <>
            <header className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                  DURANT LESSON
                </span>
                {lesson.duration_minutes != null && (
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                    ◷ {lesson.duration_minutes} {t("دقيقة", "min")}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-black leading-relaxed sm:text-3xl">
                {title}
              </h1>

              <p className="mt-3 text-sm text-slate-500">
                {mode === "watch"
                  ? t("مشاهدة فيديو الدرس", "Lesson video")
                  : t("تفاصيل ومحتوى الدرس", "Lesson details and content")}
              </p>
            </header>

            {mode === "watch" ? (
              <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
                {lesson.video_url ? (
                  <>
                    <div className="aspect-video overflow-hidden rounded-2xl bg-black">
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      ) : (
                        <video
                          className="h-full w-full"
                          src={lesson.video_url}
                          controls
                          playsInline
                          preload="metadata"
                        >
                          {t("متصفحك لا يدعم تشغيل الفيديو.", "Your browser does not support video playback.")}
                        </video>
                      )}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-bold text-slate-600">
                        {t("أنت تشاهد الآن:", "Now watching:")} {title}
                      </p>
                      <Link
                        href={basePath}
                        className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-[#17213d] hover:bg-slate-200"
                      >
                        {t("تفاصيل الدرس", "Lesson details")}
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="p-8 text-center text-sm font-bold text-slate-500">
                    {t("لا يوجد فيديو مضاف لهذا الدرس حاليا.", "No video has been added to this lesson yet.")}
                  </p>
                )}
              </section>
            ) : (
              <div className="grid gap-5 md:grid-cols-[1.5fr_1fr]">
                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-4 text-lg font-black">
                    {t("محتوى الدرس", "Lesson content")}
                  </h2>

                  {lesson.video_url ? (
                    <Link
                      href={`${basePath}/watch`}
                      className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 transition hover:border-blue-300 hover:bg-blue-100"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17213d] text-xl text-white">
                        ▶
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-black">
                          {t("الفيديو التعليمي", "Lesson video")}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {t("اضغط هنا لبدء المشاهدة داخل المنصة", "Watch inside the platform")}
                        </span>
                      </span>
                      <span className="text-xl font-bold text-blue-700">←</span>
                    </Link>
                  ) : (
                    <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                      {t("لا يوجد فيديو مضاف لهذا الدرس حاليا.", "No video has been added to this lesson yet.")}
                    </p>
                  )}

                  {lesson.attachment_url && (
                    <a
                      href={lesson.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-xl">
                        📎
                      </span>
                      <span className="flex-1">
                        <span className="block font-black">
                          {t("ملف الدرس المرفق", "Lesson attachment")}
                        </span>
                        <span className="mt-1 block text-xs text-slate-500">
                          {t("فتح الملف المرفق", "Open attached file")}
                        </span>
                      </span>
                      <span className="text-lg text-blue-700">↗</span>
                    </a>
                  )}
                </section>

                <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                    📚
                  </div>
                  <h2 className="font-black">
                    {t("رحلتك التعليمية", "Your learning journey")}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {t(
                      "ابدأ بمشاهدة شرح الدرس واستخدم الملف المرفق إذا كان متاحا.",
                      "Start by watching the lesson, and use the attachment if one is available."
                    )}
                  </p>
                  {lesson.video_url && (
                    <Link
                      href={`${basePath}/watch`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17213d] px-4 py-3 text-sm font-black text-white transition hover:bg-blue-900"
                    >
                      ▶ {t("ابدأ مشاهدة الدرس", "Start lesson")}
                    </Link>
                  )}
                </aside>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
