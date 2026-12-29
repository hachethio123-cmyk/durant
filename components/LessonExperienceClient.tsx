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

function getEmbed(url: string) {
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
  } catch {
    return null;
  }

  return null;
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
  const ar = language === "ar";
  const t = (a: string, e: string) => ar ? a : e;

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [message, setMessage] = useState("");

  const basePath =
    `/grades/${gradeSlug}/subjects/${subjectKey}/lessons/${lessonId}`;

  async function resolveVideo(url: string | null) {
    if (!url) {
      setVideoSrc("");
      return;
    }

    if (/^https?:\/\//i.test(url)) {
      setVideoSrc(url);
      return;
    }

    const { data, error } = await supabase.storage
      .from("lesson-videos")
      .createSignedUrl(url, 60 * 60 * 6);

    if (error || !data?.signedUrl) {
      setVideoSrc("");
      setMessage(
        t(
          "تعذر تجهيز رابط الفيديو. تأكد من صلاحيات التخزين.",
          "Could not prepare the video link. Check storage permissions."
        )
      );
      return;
    }

    setVideoSrc(data.signedUrl);
  }

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setMessage("");
      setVideoSrc("");

      const [lessonResult, adminResult] = await Promise.all([
        supabase
          .from("lessons")
          .select(
            "id, unit_id, title_ar, title_en, duration_minutes, video_url, attachment_url"
          )
          .eq("id", lessonId)
          .eq("is_published", true)
          .maybeSingle(),
        supabase.rpc("is_admin"),
      ]);

      if (!active) return;

      const admin = adminResult.data === true;
      setIsAdmin(admin);

      if (lessonResult.error || !lessonResult.data) {
        setLesson(null);
        setMessage(
          t(
            "تعذر تحميل الدرس أو أن الدرس غير منشور.",
            "Could not load the lesson, or it is not published."
          )
        );
      } else {
        const current = lessonResult.data as Lesson;
        setLesson(current);
        await resolveVideo(current.video_url);
      }

      if (active) setLoading(false);
    }

    void load();

    return () => {
      active = false;
    };
  }, [lessonId, language]);

  async function uploadVideo(file?: File) {
    if (!file || !lesson || !isAdmin || uploading) return;

    if (!file.type.startsWith("video/")) {
      setMessage(t("اختر ملف فيديو صالحا.", "Choose a valid video file."));
      return;
    }

    setUploading(true);
    setMessage("");

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path =
      `${gradeSlug}/${subjectKey}/${lessonId}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("lesson-videos")
      .upload(path, file, {
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      setMessage(
        t(
          `فشل رفع الفيديو: ${uploadError.message}`,
          `Upload failed: ${uploadError.message}`
        )
      );
      setUploading(false);
      return;
    }

    const { error: updateError } = await supabase
      .from("lessons")
      .update({ video_url: path })
      .eq("id", lessonId);

    if (updateError) {
      await supabase.storage.from("lesson-videos").remove([path]);

      setMessage(
        t(
          `تم رفع الملف لكن تعذر ربطه بالدرس: ${updateError.message}`,
          `File uploaded but could not be linked to lesson: ${updateError.message}`
        )
      );
      setUploading(false);
      return;
    }

    setLesson((current) =>
      current ? { ...current, video_url: path } : current
    );

    await resolveVideo(path);

    setMessage(
      t(
        "تمت إضافة فيديو الدرس بنجاح.",
        "Lesson video added successfully."
      )
    );

    setUploading(false);
  }

  const title = lesson
    ? (ar ? lesson.title_ar : lesson.title_en || lesson.title_ar)
    : "";

  const embedUrl = videoSrc ? getEmbed(videoSrc) : null;
  const isDirectVideo = Boolean(videoSrc && !embedUrl);

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f3f5fa] px-4 py-8 text-[#17213d] sm:px-6"
    >
      <div className="mx-auto max-w-5xl">

        <Link
          href={`/grades/${gradeSlug}/subjects/${subjectKey}`}
          className="mb-6 inline-flex rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-blue-700"
        >
          {t("→ العودة إلى المادة", "← Back to subject")}
        </Link>

        {loading ? (
          <div className="rounded-3xl bg-white p-12 text-center font-bold">
            {t("جاري تحميل الدرس...", "Loading lesson...")}
          </div>
        ) : !lesson ? (
          <div className="rounded-3xl bg-white p-10 text-center font-bold text-red-600">
            {message || t("الدرس غير متاح.", "Lesson unavailable.")}
          </div>
        ) : (
          <>
            <header className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                DURANT LESSON
              </span>

              <h1 className="mt-4 text-2xl font-black sm:text-3xl">
                {title}
              </h1>

              {lesson.duration_minutes != null && (
                <p className="mt-2 text-sm text-slate-500">
                  ◷ {lesson.duration_minutes} {t("دقيقة", "minutes")}
                </p>
              )}
            </header>

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-black">
                  {t("الفيديو التعليمي", "Lesson video")}
                </h2>

                {isAdmin && (
                  <label
                    className={`cursor-pointer rounded-xl bg-[#17213d] px-5 py-3 text-sm font-black text-white transition hover:bg-blue-900 ${
                      uploading ? "pointer-events-none opacity-50" : ""
                    }`}
                  >
                    {uploading
                      ? t("جاري رفع الفيديو...", "Uploading video...")
                      : t("＋ إضافة فيديو", "＋ Add video")}

                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      disabled={uploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void uploadVideo(file);
                        e.currentTarget.value = "";
                      }}
                    />
                  </label>
                )}
              </div>

              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-[#101827]">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : isDirectVideo ? (
                  <video
                    key={videoSrc}
                    src={videoSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-4 px-4 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-4xl text-white">
                      ▶
                    </div>

                    <p className="font-bold text-white">
                      {t(
                        "لم تتم إضافة فيديو لهذا الدرس بعد",
                        "No video has been added yet"
                      )}
                    </p>

                    {isAdmin && (
                      <p className="text-xs text-slate-300">
                        {t(
                          "استخدم زر إضافة فيديو بالأعلى",
                          "Use the Add video button above"
                        )}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {message && (
                <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm font-bold text-blue-800">
                  {message}
                </p>
              )}
            </section>

            {mode === "details" && (
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <Link
                  href={`${basePath}/watch`}
                  className="rounded-2xl bg-[#17213d] p-5 text-center font-black text-white hover:bg-blue-900"
                >
                  ▶ {t("فتح صفحة مشاهدة الفيديو", "Open video player")}
                </Link>

                {lesson.attachment_url && (
                  <a
                    href={lesson.attachment_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-slate-200 bg-white p-5 text-center font-black text-[#17213d]"
                  >
                    📎 {t("فتح ملف الدرس المرفق", "Open lesson attachment")}
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
