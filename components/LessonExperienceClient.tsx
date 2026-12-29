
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

type LessonNote = {
  id: string;
  time: number;
  text: string;
  createdAt: number;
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
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";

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
  const playerRef = useRef<HTMLDivElement>(null);
  const noteInputRef = useRef<HTMLTextAreaElement>(null);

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

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [showNotes, setShowNotes] = useState(true);

  const [notes, setNotes] = useState<LessonNote[]>([]);
  const [noteDraft, setNoteDraft] = useState("");

  const basePath =
    `/grades/${gradeSlug}/subjects/${subjectKey}/lessons/${lessonId}`;

  const progress =
    videoDuration > 0
      ? Math.min((currentTime / videoDuration) * 100, 100)
      : 0;

  const embedUrl = videoSrc ? getEmbed(videoSrc) : null;
  const isDirectVideo = Boolean(videoSrc && !embedUrl);

  async function resolveVideo(url: string | null): Promise<string> {
    if (!url) return "";

    if (/^https?:\/\//i.test(url)) return url;

    const { data, error } = await supabase.storage
      .from("lesson-videos")
      .createSignedUrl(url, 60 * 60 * 6);

    if (error || !data?.signedUrl) {
      throw new Error(
        t(
          "تعذر تجهيز رابط الفيديو. تأكد من صلاحيات التخزين.",
          "Could not prepare the video link. Check storage permissions."
        )
      );
    }

    return data.signedUrl;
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

      setIsAdmin(adminResult.data === true);

      if (lessonResult.error || !lessonResult.data) {
        setLesson(null);
        setMessage(
          t(
            "تعذر تحميل الدرس أو أن الدرس غير منشور.",
            "Could not load the lesson, or it is not published."
          )
        );
        setLoading(false);
        return;
      }

      const current = lessonResult.data as Lesson;
      setLesson(current);

      try {
        const source = await resolveVideo(current.video_url);
        if (active) setVideoSrc(source);
      } catch (error) {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : t("تعذر تحميل الفيديو.", "Could not load video.")
          );
        }
      }

      if (active) setLoading(false);
    }

    void load();

    return () => {
      active = false;
    };
  }, [lessonId, language]);

  // تحميل موضع المشاهدة والملاحظات المحفوظة
  useEffect(() => {
    setCurrentTime(0);
    setVideoDuration(0);
    setSavedPosition(0);
    setResumeAvailable(false);
    setNotes([]);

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

      const savedNotes = localStorage.getItem(
        `durant-video-notes-${lessonId}`
      );

      if (savedNotes) {
        const parsed = JSON.parse(savedNotes);

        if (Array.isArray(parsed)) {
          setNotes(parsed);
        }
      }
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  }, [lessonId]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, videoSrc]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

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

  function saveNotes(nextNotes: LessonNote[]) {
    setNotes(nextNotes);

    try {
      localStorage.setItem(
        `durant-video-notes-${lessonId}`,
        JSON.stringify(nextNotes)
      );
    } catch {
      setMessage(
        t(
          "تعذر حفظ الملاحظات على هذا الجهاز.",
          "Could not save notes on this device."
        )
      );
    }
  }

  function handleVideoMetadata() {
    const video = videoRef.current;
    if (!video) return;

    const duration = Number.isFinite(video.duration)
      ? video.duration
      : 0;

    setVideoDuration(duration);
    video.playbackRate = playbackRate;

    if (
      savedPosition > 5 &&
      duration > 0 &&
      savedPosition < duration - 5
    ) {
      setResumeAvailable(true);
    } else {
      setResumeAvailable(false);
    }
  }

  function seekTo(time: number) {
    const video = videoRef.current;
    if (!video) return;

    const safeTime = Math.max(
      0,
      Math.min(time, videoDuration || time)
    );

    video.currentTime = safeTime;
    setCurrentTime(safeTime);
    saveProgress(safeTime);
  }

  async function togglePlay() {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (video.paused) {
        await video.play();
      } else {
        video.pause();
      }
    } catch {
      setMessage(
        t(
          "تعذر تشغيل الفيديو. حاول مرة أخرى.",
          "Could not play the video. Please try again."
        )
      );
    }
  }

  function changeVolume(value: number) {
    const video = videoRef.current;
    if (!video) return;

    const next = Math.max(0, Math.min(1, value));

    video.volume = next;
    video.muted = next === 0;

    setVolume(next);
    setMuted(next === 0);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);

    if (!video.muted && video.volume === 0) {
      video.volume = 0.7;
      setVolume(0.7);
    }
  }

  async function toggleFullscreen() {
    const target = playerRef.current;
    if (!target) return;

    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setMessage(
        t(
          "تعذر تفعيل وضع ملء الشاشة.",
          "Could not activate fullscreen mode."
        )
      );
    }
  }

  function addNote() {
    const text = noteDraft.trim();

    if (!text) {
      noteInputRef.current?.focus();
      return;
    }

    const note: LessonNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      time: currentTime,
      text,
      createdAt: Date.now(),
    };

    saveNotes(
      [...notes, note].sort((a, b) => a.time - b.time)
    );

    setNoteDraft("");
    setMessage(
      t("تم حفظ ملاحظتك على هذا الجهاز.", "Your note has been saved.")
    );
  }

  function deleteNote(id: string) {
    saveNotes(notes.filter((note) => note.id !== id));
  }

  function handleVideoEnded() {
    setCurrentTime(videoDuration);

    try {
      localStorage.removeItem(
        `durant-video-progress-${lessonId}`
      );
    } catch {
      // تجاهل أخطاء التخزين
    }

    setSavedPosition(0);
    setResumeAvailable(false);
    setIsPlaying(false);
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

    setCurrentTime(0);
    setSavedPosition(0);
    setResumeAvailable(false);

    try {
      localStorage.removeItem(
        `durant-video-progress-${lessonId}`
      );
    } catch {
      // تجاهل أخطاء التخزين
    }

    try {
      const source = await resolveVideo(path);
      setVideoSrc(source);
      setMessage(
        t(
          "تمت إضافة فيديو الدرس بنجاح.",
          "Lesson video added successfully."
        )
      );
    } catch (error) {
      setVideoSrc("");
      setMessage(
        error instanceof Error
          ? error.message
          : t("تعذر تجهيز الفيديو.", "Could not prepare video.")
      );
    }

    setUploading(false);
  }

  const title = lesson
    ? ar
      ? lesson.title_ar
      : lesson.title_en || lesson.title_ar
    : "";

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#f2f5fb] px-3 py-5 text-[#17213d] sm:px-6 sm:py-8"
    >
      <div className="pointer-events-none fixed -top-40 left-1/4 h-96 w-96 rounded-full bg-blue-200/25 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 right-0 h-96 w-96 rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/grades/${gradeSlug}/subjects/${subjectKey}`}
            className="group inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-700 group-hover:bg-[#17213d] group-hover:text-white">
              {ar ? "→" : "←"}
            </span>
            {t("العودة إلى المادة", "Back to subject")}
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-black text-blue-800 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            DURANT VIDEO STUDIO
          </div>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
            <p className="font-black">
              {t("جاري تجهيز تجربة التعلم...", "Preparing your learning experience...")}
            </p>
          </div>
        ) : !lesson ? (
          <div className="rounded-[2rem] border border-red-100 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-600">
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
            {/* Hero */}
            <header className="relative mb-5 overflow-hidden rounded-[2rem] bg-[#111c37] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-9">
              <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -left-6 -top-14 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-widest text-blue-200">
                    DURANT ORIGINAL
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
                    ◷
                    {lesson.duration_minutes != null
                      ? `${lesson.duration_minutes} ${t("دقيقة", "minutes")}`
                      : t("درس تعليمي", "Educational lesson")}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-bold text-blue-100">
                    ✦ DURANT EXPERIENCE
                  </div>
                </div>
              </div>
            </header>

            {/* Main Player */}
            <section className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-xl shadow-blue-950/[0.05] sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                    <h2 className="text-lg font-black">
                      {t("استوديو المشاهدة", "VIDEO STUDIO")}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {t("كل أدوات التعلم في مكان واحد", "Everything you need to learn")}
                  </p>
                </div>

                {isAdmin && (
                  <label
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#17213d] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-900 ${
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

              {/* Player Screen */}
              <div
                ref={playerRef}
                className="group/player relative overflow-hidden rounded-[1.5rem] bg-[#080f1d] shadow-inner"
              >
                <div className="relative aspect-video">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={title}
                      className="absolute inset-0 h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  ) : isDirectVideo ? (
                    <>
                      <video
                        ref={videoRef}
                        key={videoSrc}
                        src={videoSrc}
                        playsInline
                        preload="metadata"
                        className="absolute inset-0 h-full w-full object-contain"
                        onLoadedMetadata={handleVideoMetadata}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onTimeUpdate={(e) => {
                          const time = e.currentTarget.currentTime;
                          setCurrentTime(time);

                          // حفظ موضع المشاهدة بشكل دوري لتقليل عمليات التخزين
                          if (Math.floor(time) % 3 === 0) {
                            saveProgress(time);
                          }
                        }}
                        onDurationChange={(e) => {
                          const duration = e.currentTarget.duration;
                          if (Number.isFinite(duration)) {
                            setVideoDuration(duration);
                          }
                        }}
                        onVolumeChange={(e) => {
                          setVolume(e.currentTarget.volume);
                          setMuted(e.currentTarget.muted);
                        }}
                        onEnded={handleVideoEnded}
                        onError={() =>
                          setMessage(
                            t(
                              "حدث خطأ أثناء تحميل الفيديو. حاول تحديث الصفحة.",
                              "An error occurred while loading the video. Try refreshing."
                            )
                          )
                        }
                        onClick={() => void togglePlay()}
                      />

                      {!isPlaying && (
                        <button
                          type="button"
                          onClick={() => void togglePlay()}
                          aria-label={t("تشغيل الفيديو", "Play video")}
                          className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-blue-600/90 text-3xl text-white shadow-2xl shadow-blue-500/30 transition hover:scale-110 hover:bg-blue-500 sm:h-24 sm:w-24"
                        >
                          ▶
                        </button>
                      )}

                      {/* Custom Controls */}
                      <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/65 to-transparent px-3 pb-3 pt-12 opacity-100 transition-opacity sm:px-5 sm:pb-5">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="text-[10px] font-bold tabular-nums text-white/80" dir="ltr">
                            {formatTime(currentTime)}
                          </span>

                          <input
                            aria-label={t("تقدم الفيديو", "Video progress")}
                            type="range"
                            min={0}
                            max={videoDuration || 100}
                            step={0.1}
                            value={Math.min(currentTime, videoDuration || 100)}
                            onChange={(e) => seekTo(Number(e.target.value))}
                            className="h-1.5 min-w-0 flex-1 cursor-pointer accent-blue-500"
                          />

                          <span className="text-[10px] font-bold tabular-nums text-white/80" dir="ltr">
                            {formatTime(videoDuration)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => void togglePlay()}
                              className="text-xl font-black text-white transition hover:scale-110"
                              aria-label={t("تشغيل أو إيقاف", "Play or pause")}
                            >
                              {isPlaying ? "Ⅱ" : "▶"}
                            </button>

                            <button
                              type="button"
                              onClick={() => seekTo(currentTime - 10)}
                              className="text-sm font-black text-white/90 hover:text-blue-300"
                              aria-label={t("رجوع 10 ثوان", "Back 10 seconds")}
                            >
                              ↶ 10
                            </button>

                            <button
                              type="button"
                              onClick={() => seekTo(currentTime + 10)}
                              className="text-sm font-black text-white/90 hover:text-blue-300"
                              aria-label={t("تقديم 10 ثوان", "Forward 10 seconds")}
                            >
                              10 ↷
                            </button>

                            <button
                              type="button"
                              onClick={toggleMute}
                              className="text-lg text-white hover:text-blue-300"
                              aria-label={t("كتم الصوت", "Mute")}
                            >
                              {muted || volume === 0 ? "🔇" : "🔊"}
                            </button>

                            <input
                              aria-label={t("مستوى الصوت", "Volume")}
                              type="range"
                              min={0}
                              max={1}
                              step={0.05}
                              value={muted ? 0 : volume}
                              onChange={(e) => changeVolume(Number(e.target.value))}
                              className="hidden w-20 cursor-pointer accent-blue-500 sm:block"
                            />
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setShowSpeedMenu((value) => !value)}
                                className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-black text-white transition hover:bg-white/20"
                              >
                                {playbackRate}x
                              </button>

                              {showSpeedMenu && (
                                <div className="absolute bottom-11 end-0 z-30 min-w-28 overflow-hidden rounded-xl border border-white/10 bg-[#17213d] p-1 shadow-xl">
                                  {PLAYBACK_RATES.map((rate) => (
                                    <button
                                      type="button"
                                      key={rate}
                                      onClick={() => {
                                        setPlaybackRate(rate);
                                        setShowSpeedMenu(false);
                                      }}
                                      className={`block w-full rounded-lg px-3 py-2 text-start text-xs font-bold ${
                                        playbackRate === rate
                                          ? "bg-blue-600 text-white"
                                          : "text-white/80 hover:bg-white/10"
                                      }`}
                                    >
                                      {rate}x
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => void toggleFullscreen()}
                              className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white transition hover:bg-white/20"
                              aria-label={t("ملء الشاشة", "Fullscreen")}
                            >
                              {isFullscreen ? "⊙" : "⛶"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.07] text-4xl text-blue-200 shadow-2xl">
                        ▶
                      </div>

                      <h3 className="text-lg font-black text-white sm:text-xl">
                        {t("رحلتك التعليمية تبدأ هنا", "Your learning journey starts here")}
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                        {t(
                          "لم تتم إضافة فيديو لهذا الدرس حتى الآن. يمكنك العودة لاحقًا لمتابعة المحتوى.",
                          "A video has not been added to this lesson yet."
                        )}
                      </p>

                      {isAdmin && (
                        <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-blue-200">
                          {t(
                            "يمكنك إضافة فيديو من الزر الموجود أعلى المشغل",
                            "You can add a video using the button above"
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Resume */}
              {isDirectVideo && resumeAvailable && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <div>
                    <p className="text-sm font-black text-blue-950">
                      {t("أهلاً بعودتك! 👋", "Welcome back! 👋")}
                    </p>
                    <p className="mt-1 text-xs font-bold text-blue-800">
                      {t(
                        `آخر مرة توقفت عند ${formatTime(savedPosition)}`,
                        `You stopped at ${formatTime(savedPosition)}`
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      seekTo(savedPosition);
                      setResumeAvailable(false);
                      void videoRef.current?.play();
                    }}
                    className="rounded-xl bg-blue-700 px-5 py-3 text-xs font-black text-white shadow-md transition hover:bg-blue-800"
                  >
                    ▶ {t("استكمال المشاهدة", "Resume watching")}
                  </button>
                </div>
              )}

              {/* Message */}
              {message && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm font-bold leading-7 text-blue-900"
                >
                  {message}
                </div>
              )}

              {/* Player Footer */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f6f8fc] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    ✦
                  </span>
                  {t("مساحة تعلم مخصصة لك", "Your personal learning space")}
                </div>

                {isDirectVideo && (
                  <div className="text-xs font-black text-[#17213d]" dir="ltr">
                    {Math.round(progress)}% {t("تمت المشاهدة", "watched")}
                  </div>
                )}
              </div>
            </section>

            {/* Notes and lesson information */}
            <section className="mt-5 grid gap-4 lg:grid-cols-[1fr_340px]">

              {/* Notes */}
              <div className="overflow-hidden rounded-[1.7rem] border border-slate-200/80 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setShowNotes((value) => !value)}
                  className="flex w-full items-center justify-between gap-3 p-5 text-start sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                      📝
                    </div>
                    <div>
                      <h3 className="font-black text-[#17213d]">
                        {t("دفتر ملاحظاتي", "MY NOTES")}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {t(
                          "سجل أفكارك واربطها بلحظات الفيديو",
                          "Save your ideas with video timestamps"
                        )}
                      </p>
                    </div>
                  </div>

                  <span className="text-lg text-blue-700">
                    {showNotes ? "−" : "+"}
                  </span>
                </button>

                {showNotes && (
                  <div className="border-t border-slate-100 p-5 sm:p-6">
                    <div className="rounded-2xl border border-blue-100 bg-[#f7f9fd] p-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-[#17213d]">
                          {t("ملاحظة جديدة", "NEW NOTE")}
                        </span>

                        <span className="rounded-lg bg-blue-100 px-3 py-1.5 text-[11px] font-black text-blue-800" dir="ltr">
                          {formatTime(currentTime)}
                        </span>
                      </div>

                      <textarea
                        ref={noteInputRef}
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder={t(
                          "اكتب معلومة مهمة أو سؤالًا تريد مراجعته...",
                          "Write an important idea or a question to review..."
                        )}
                        rows={3}
                        className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm font-medium leading-7 text-[#17213d] outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                      />

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[10px] font-bold text-slate-400">
                          {t(
                            "سيتم ربط الملاحظة بوقت الفيديو الحالي.",
                            "Your note will be linked to the current video time."
                          )}
                        </p>

                        <button
                          type="button"
                          onClick={addNote}
                          className="rounded-xl bg-[#17213d] px-5 py-3 text-xs font-black text-white transition hover:bg-blue-800"
                        >
                          ＋ {t("حفظ الملاحظة", "Save note")}
                        </button>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-sm font-black text-[#17213d]">
                          {t("ملاحظاتي المسجلة", "SAVED NOTES")}
                        </h4>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">
                          {notes.length}
                        </span>
                      </div>

                      {notes.length > 0 ? (
                        <div className="space-y-3">
                          {notes.map((note) => (
                            <div
                              key={note.id}
                              className="group flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 transition hover:border-blue-200 hover:bg-blue-50/40"
                            >
                              <button
                                type="button"
                                onClick={() => seekTo(note.time)}
                                className="shrink-0 rounded-lg bg-blue-100 px-3 py-2 text-[11px] font-black text-blue-800 transition hover:bg-blue-700 hover:text-white"
                                dir="ltr"
                              >
                                ▶ {formatTime(note.time)}
                              </button>

                              <p className="min-w-0 flex-1 whitespace-pre-wrap break-words text-sm font-medium leading-7 text-slate-700">
                                {note.text}
                              </p>

                              <button
                                type="button"
                                onClick={() => deleteNote(note.id)}
                                className="shrink-0 rounded-lg px-2 py-1 text-xs font-black text-slate-300 transition hover:bg-red-50 hover:text-red-600"
                                aria-label={t("حذف الملاحظة", "Delete note")}
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="rounded-xl bg-[#f7f9fd] px-4 py-8 text-center">
                          <div className="text-3xl">📓</div>
                          <p className="mt-3 text-sm font-bold text-slate-500">
                            {t(
                              "دفترك جاهز! اكتب أول ملاحظة أثناء المشاهدة.",
                              "Your notebook is ready! Add your first note while watching."
                            )}
                          </p>
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-[10px] font-bold leading-6 text-slate-400">
                      {t(
                        "ملاحظاتك محفوظة على هذا الجهاز والمتصفح، وليست متزامنة بين الأجهزة.",
                        "Your notes are stored in this browser on this device and are not synced across devices."
                      )}
                    </p>
                  </div>
                )}
              </div>

              {/* Lesson Info */}
              <div className="space-y-4">
                <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-700">
                      ✦
                    </div>
                    <div>
                      <h3 className="font-black text-[#17213d]">
                        {t("عن هذا الدرس", "ABOUT THIS LESSON")}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {t("استمر في التعلم والتقدم", "Keep learning and progressing")}
                      </p>
                    </div>
                  </div>

                  <h2 className="mt-5 text-base font-black leading-relaxed text-[#17213d]">
                    {title}
                  </h2>

                  <div className="mt-5 space-y-3">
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

                    <div className="rounded-xl bg-[#f5f7fc] p-4">
                      <p className="text-xs font-bold text-slate-400">
                        {t("ملاحظاتك", "YOUR NOTES")}
                      </p>
                      <p className="mt-2 text-sm font-black text-blue-700">
                        {notes.length} {t("ملاحظة محفوظة", "saved notes")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Resources */}
                <div className="rounded-[1.7rem] border border-slate-200/80 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-xl">
                      📚
                    </div>
                    <div>
                      <h3 className="font-black text-[#17213d]">
                        {t("موارد الدرس", "LESSON RESOURCES")}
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
              </div>
            </section>

            {/* Navigation */}
            {mode === "details" && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  href={`${basePath}/watch`}
                  className="group flex items-center justify-center gap-3 rounded-2xl bg-[#17213d] p-5 text-center font-black text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-900"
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
