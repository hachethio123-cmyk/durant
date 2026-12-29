
"use client";

import { useEffect, useRef, useState } from "react";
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

const PLAYBACK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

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

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "00:00";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = Math.floor(seconds % 60);

  const pad = (value: number) => String(value).padStart(2, "0");

  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(remaining)}`
    : `${pad(minutes)}:${pad(remaining)}`;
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
  const t = (a: string, e: string) => (ar ? a : e);

  const videoRef = useRef<HTMLVideoElement>(null);

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [message, setMessage] = useState("");

  const [playbackRate, setPlaybackRate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [savedPosition, setSavedPosition] = useState(0);
  const [resumeAvailable, setResumeAvailable] = useState(false);

  const basePath =
    `/grades/${gradeSlug}/subjects/${subjectKey}/lessons/${lessonId}`;

  const progress =
    videoDuration > 0
      ? Math.min((currentTime / videoDuration) * 100, 100)
      : 0;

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

  // استرجاع آخر موضع مشاهدة محفوظ
  useEffect(() => {
    setCurrentTime(0);
    setVideoDuration(0);
    setSavedPosition(0);
    setResumeAvailable(false);

    try {
      const saved = localStorage.getItem(
        `durant-video-progress-${lessonId}`
      );

      if (saved) {
        const position = Number(saved);

        if (Number.isFinite(position) && position > 5) {
          setSavedPosition(position);
          setResumeAvailable(true);
        }
      }
    } catch {
      // تجاهل تعذر استخدام التخزين المحلي
    }
  }, [lessonId]);

  // تطبيق سرعة التشغيل المختارة
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, videoSrc]);

  function saveProgress(time: number) {
    if (!Number.isFinite(time) || time < 0) return;

    try {
      localStorage.setItem(
        `durant-video-progress-${lessonId}`,
        String(time)
      );
    } catch {
      // تجاهل تعذر الحفظ
    }
  }

  function handleVideoMetadata() {
    const video = videoRef.current;
    if (!video) return;

    setVideoDuration(video.duration);
    video.playbackRate = playbackRate;

    if (
      resumeAvailable &&
      savedPosition > 5 &&
      savedPosition < video.duration - 5
    ) {
      video.currentTime = savedPosition;
      setCurrentTime(savedPosition);
    } else {
      setCurrentTime(video.currentTime);
    }
  }

  function handleVideoEnded() {
    setCurrentTime(videoDuration);
    try {
      localStorage.removeItem(
        `durant-video-progress-${lessonId}`
      );
    } catch {
      // تجاهل تعذر الحذف
    }
  }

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
      // نحافظ على الملف المرفوع حتى لا نضطر لرفعه مرة أخرى
      setMessage(
        t(
          `تم رفع الملف لكن تعذر ربطه بالدرس: ${updateError.message}. الملف محفوظ في التخزين.`,
          `File uploaded but could not be linked to lesson: ${updateError.message}. The file is preserved in storage.`
        )
      );
      setUploading(false);
      return;
    }

    setLesson((current) =>
      current ? { ...current, video_url: path } : current
    );

    setResumeAvailable(false);
    setSavedPosition(0);
    setCurrentTime(0);

    try {
      localStorage.removeItem(
        `durant-video-progress-${lessonId}`
      );
    } catch {
      // تجاهل تعذر الحذف
    }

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
    ? ar
      ? lesson.title_ar
      : lesson.title_en || lesson.title_ar
    : "";

  const embedUrl = videoSrc ? getEmbed(videoSrc) : null;
  const isDirectVideo = Boolean(videoSrc && !embedUrl);

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#f3f5fb] px-3 py-5 text-[#17213d] sm:px-6 sm:py-8"
    >
      <div className="pointer-events-none fixed -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 right-0 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* شريط التنقل */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/grades/${gradeSlug}/subjects/${subjectKey}`}
            className="group inline-flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm font-black shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-700 transition group-hover:bg-[#17213d] group-hover:text-white">
              {ar ? "→" : "←"}
            </span>
            {t("العودة إلى المادة", "Back to subject")}
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-black text-blue-800 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            DURANT LEARNING SPACE
          </div>
        </div>

        {loading ? (
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
            <p className="font-black text-[#17213d]">
              {t("جاري تجهيز تجربة التعلم...", "Preparing your learning experience...")}
            </p>
          </div>
        ) : !lesson ? (
          <div className="rounded-[2rem] border border-red-100 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl">
              !
            </div>
            <h2 className="text-xl font-black text-red-700">
              {t("تعذر فتح الدرس", "Unable to open lesson")}
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              {message || t("الدرس غير متاح حاليا.", "Lesson unavailable.")}
            </p>
          </div>
        ) : (
          <>
            {/* عنوان الدرس */}
            <header className="relative mb-5 overflow-hidden rounded-[2rem] bg-[#17213d] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8">
              <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -left-6 -top-14 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-widest text-blue-200">
                    DURANT LESSON
                  </span>
                  <span className="rounded-lg bg-emerald-400/15 px-3 py-1.5 text-[10px] font-black text-emerald-300">
                    {t("رحلة التعلم", "LEARNING JOURNEY")}
                  </span>
                </div>

                <h1 className="max-w-4xl text-2xl font-black leading-relaxed sm:text-3xl lg:text-4xl">
                  {title}
                </h1>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-bold text-blue-100">
                    <span>◷</span>
                    {lesson.duration_minutes != null
                      ? `${lesson.duration_minutes} ${t("دقيقة", "minutes")}`
                      : t("درس تعليمي", "Educational lesson")}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-bold text-blue-100">
                    <span>✦</span>
                    DURANT EXPERIENCE
                  </div>
                </div>
              </div>
            </header>

            {/* مشغل الفيديو */}
            <section className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-xl shadow-blue-950/[0.04] sm:p-5">

              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    <h2 className="text-lg font-black">
                      {t("مساحة المشاهدة", "WATCHING SPACE")}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {t("ركز، تعلم، وواصل رحلتك", "Focus, learn, and keep growing")}
                  </p>
                </div>

                {isAdmin && (
                  <label
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#17213d] px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-900 ${
                      uploading ? "pointer-events-none opacity-50" : ""
                    }`}
                  >
                    <span className="text-lg">＋</span>
                    {uploading
                      ? t("جاري رفع الفيديو...", "Uploading video...")
                      : t("إضافة فيديو", "Add video")}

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

              {/* الشاشة */}
              <div className="relative aspect-video overflow-hidden rounded-[1.4rem] bg-[#0b1221] shadow-inner">

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,74,139,0.17),transparent_70%)]" />

                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={title}
                    className="relative z-10 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : isDirectVideo ? (
                  <video
                    ref={videoRef}
                    key={videoSrc}
                    src={videoSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className="relative z-10 h-full w-full"
                    onLoadedMetadata={handleVideoMetadata}
                    onTimeUpdate={(e) => {
                      const time = e.currentTarget.currentTime;
                      setCurrentTime(time);
                      saveProgress(time);
                    }}
                    onDurationChange={(e) =>
                      setVideoDuration(e.currentTarget.duration)
                    }
                    onEnded={handleVideoEnded}
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute left-1/4 top-1/4 h-40 w-40 rounded-full border border-blue-300/30" />
                      <div className="absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full border border-blue-300/20" />
                    </div>

                    <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.07] text-4xl text-blue-200 shadow-2xl shadow-blue-500/10">
                      ▶
                    </div>

                    <h3 className="relative text-lg font-black text-white sm:text-xl">
                      {t(
                        "رحلتك التعليمية تبدأ هنا",
                        "Your learning journey starts here"
                      )}
                    </h3>

                    <p className="relative mt-3 max-w-md text-sm leading-7 text-slate-400">
                      {t(
                        "لم تتم إضافة فيديو لهذا الدرس حتى الآن. يمكنك العودة لاحقًا لمتابعة المحتوى التعليمي.",
                        "A video has not been added to this lesson yet. Come back later to watch the lesson."
                      )}
                    </p>

                    {isAdmin && (
                      <p className="relative mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-blue-200">
                        {t(
                          "يمكنك إضافة فيديو من الزر الموجود أعلى المشغل",
                          "You can add a video using the button above"
                        )}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* أدوات المشاهدة للفيديو المباشر */}
              {isDirectVideo && (
                <div className="mt-4 rounded-2xl border border-slate-100 bg-[#f7f9fd] p-4">

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-black text-[#17213d]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        ◴
                      </span>
                      {t("سرعة التشغيل", "Playback speed")}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {PLAYBACK_RATES.map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setPlaybackRate(rate)}
                          className={`rounded-lg px-3 py-2 text-xs font-black transition ${
                            playbackRate === rate
                              ? "bg-[#17213d] text-white shadow-md"
                              : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                      <span>{t("تقدم المشاهدة", "Viewing progress")}</span>
                      <span dir="ltr" className="tabular-nums">
                        {formatTime(currentTime)} / {formatTime(videoDuration)}
                      </span>
                    </div>

                    <div
                      className="h-2 overflow-hidden rounded-full bg-slate-200"
                      role="progressbar"
                      aria-valuenow={Math.round(progress)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-[width] duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {resumeAvailable && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
                      <p className="text-xs font-bold text-blue-900">
                        {t(
                          `آخر مشاهدة توقفت عند ${formatTime(savedPosition)}`,
                          `Your last session stopped at ${formatTime(savedPosition)}`
                        )}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          if (videoRef.current) {
                            videoRef.current.currentTime = savedPosition;
                            void videoRef.current.play();
                            setResumeAvailable(false);
                          }
                        }}
                        className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-black text-white transition hover:bg-blue-800"
                      >
                        {t("استكمال المشاهدة", "Resume watching")}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* الرسائل */}
              {message && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border p-4 text-sm font-bold leading-7 ${
                    message.includes("نجاح") || message.includes("successfully")
                      ? "border-emerald-100 bg-emerald-50 text-emerald-800"
                      : "border-blue-100 bg-blue-50 text-blue-900"
                  }`}
                >
                  {message}
                </div>
              )}
            </section>

            {/* معلومات الدرس والمرفقات */}
            <section className="mt-5 grid gap-4 lg:grid-cols-[1fr_300px]">

              <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-700">
                    ✦
                  </div>

                  <div>
                    <h3 className="font-black text-[#17213d]">
                      {t("عن هذا الدرس", "About this lesson")}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {t("استمر في التعلم والتقدم", "Keep learning and progressing")}
                    </p>
                  </div>
                </div>

                <h2 className="mt-5 text-lg font-black leading-relaxed text-[#17213d]">
                  {title}
                </h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f5f7fc] p-4">
                    <p className="text-xs font-bold text-slate-400">
                      {t("حالة المحتوى", "Content status")}
                    </p>
                    <p className="mt-2 text-sm font-black text-emerald-700">
                      ● {t("درس منشور", "Published lesson")}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f5f7fc] p-4">
                    <p className="text-xs font-bold text-slate-400">
                      {t("مدة الدرس", "Lesson duration")}
                    </p>
                    <p className="mt-2 text-sm font-black text-[#17213d]">
                      {lesson.duration_minutes != null
                        ? `${lesson.duration_minutes} ${t("دقيقة", "minutes")}`
                        : t("غير محددة", "Not specified")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-xl">
                    📚
                  </div>
                  <div>
                    <h3 className="font-black text-[#17213d]">
                      {t("موارد الدرس", "Lesson resources")}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {t("ملفات ومرفقات", "Files and attachments")}
                    </p>
                  </div>
                </div>

                {lesson.attachment_url ? (
                  <a
                    href={lesson.attachment_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-[#f7f9fd] p-4 transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                        📎
                      </span>
                      <div>
                        <p className="text-sm font-black text-[#17213d]">
                          {t("ملف الدرس المرفق", "Lesson attachment")}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {t("اضغط لفتح الملف", "Click to open file")}
                        </p>
                      </div>
                    </div>
                    <span className="text-blue-700">↗</span>
                  </a>
                ) : (
                  <div className="mt-5 rounded-xl bg-[#f7f9fd] p-5 text-center">
                    <span className="text-2xl">📂</span>
                    <p className="mt-3 text-xs font-bold text-slate-400">
                      {t("لا توجد مرفقات لهذا الدرس", "No attachments available")}
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* التنقل */}
            {mode === "details" && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  href={`${basePath}/watch`}
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-[#17213d] p-5 text-center font-black text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-1 hover:bg-blue-900 hover:shadow-xl"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition group-hover:scale-110">
                    ▶
                  </span>
                  {t("الدخول إلى وضع المشاهدة", "Enter watching mode")}
                </Link>

                <Link
                  href={`/grades/${gradeSlug}/subjects/${subjectKey}`}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center font-black text-[#17213d] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >
                  <span className="text-xl">▤</span>
                  {t("العودة إلى قائمة الدروس", "Back to lessons")}
                </Link>
              </div>
            )}

            <footer className="mt-8 pb-4 text-center">
              <p className="text-[10px] font-black tracking-[0.25em] text-slate-400">
                POWERED BY DURANT EDUCATIONAL PLATFORM
              </p>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}
