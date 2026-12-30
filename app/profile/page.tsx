
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/components/ThemeProvider";

type StudentProfile = {
  id: string;
  full_name: string;
  grade: string;
  created_at: string;
};

type AvatarOption = {
  id: string;
  nameAr: string;
  nameEn: string;
  gender: "boy" | "girl";
  seed: string;
  color: string;
};

const grades: Record<string, { ar: string; en: string }> = {
  "first-prep": { ar: "الصف الأول الإعدادي", en: "First Preparatory" },
  "second-prep": { ar: "الصف الثاني الإعدادي", en: "Second Preparatory" },
  "third-prep": { ar: "الصف الثالث الإعدادي", en: "Third Preparatory" },
  "first-secondary": { ar: "الصف الأول الثانوي", en: "First Secondary" },
  "second-secondary": { ar: "الصف الثاني الثانوي", en: "Second Secondary" },
  "third-secondary": { ar: "الصف الثالث الثانوي", en: "Third Secondary" },
  "not-selected": { ar: "لم يتم تحديد الصف", en: "Grade not selected" },
};

const avatars: AvatarOption[] = [
  { id: "boy-1", nameAr: "المغامر", nameEn: "The Adventurer", gender: "boy", seed: "Felix", color: "#dbeafe" },
  { id: "boy-2", nameAr: "البطل", nameEn: "The Hero", gender: "boy", seed: "Jude", color: "#ede9fe" },
  { id: "boy-3", nameAr: "المستكشف", nameEn: "The Explorer", gender: "boy", seed: "Aidan", color: "#dcfce7" },
  { id: "boy-4", nameAr: "العبقري", nameEn: "The Genius", gender: "boy", seed: "Ryan", color: "#fef3c7" },
  { id: "girl-1", nameAr: "النجمة", nameEn: "The Star", gender: "girl", seed: "Luna", color: "#fce7f3" },
  { id: "girl-2", nameAr: "المبدعة", nameEn: "The Creative", gender: "girl", seed: "Maya", color: "#f3e8ff" },
  { id: "girl-3", nameAr: "المستكشفة", nameEn: "The Explorer", gender: "girl", seed: "Avery", color: "#cffafe" },
  { id: "girl-4", nameAr: "البطلة", nameEn: "The Hero", gender: "girl", seed: "Nora", color: "#ffedd5" },
];

function getAvatarUrl(seed: string) {
  return `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;
}

export default function ProfilePage() {
  const router = useRouter();
  const { language, languageReady } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isArabic = language === "ar";
  const direction = isArabic ? "rtl" : "ltr";
  const t = (ar: string, en: string) => (isArabic ? ar : en);

  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const [avatarUrl, setAvatarUrl] = useState("");
  const [avatarChoice, setAvatarChoice] = useState("default");
  const [filter, setFilter] = useState<"all" | "boy" | "girl">("all");
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    router.prefetch("/dashboard");
    let active = true;

    async function loadProfile() {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (!active) return;

        if (authError || !authData.user) {
          router.replace("/login");
          return;
        }

        const user = authData.user;

        const { data, error } = await supabase
          .from("profiles")
          .select("id, full_name, grade, created_at")
          .eq("id", user.id)
          .single();

        if (!active) return;

        if (error || !data) {
          setMessage(
            t(
              "تعذر تحميل بيانات البروفايل. حاول مرة أخرى.",
              "Unable to load your profile. Please try again."
            )
          );
          setLoading(false);
          return;
        }

        const metadata = user.user_metadata ?? {};

        setProfile(data);
        setName(data.full_name ?? "");
        setEmail(user.email ?? "");
        setAvatarUrl(metadata.avatar_url ?? "");
        setAvatarChoice(metadata.avatar_choice ?? "default");
        setLoading(false);
      } catch {
        if (active) {
          setMessage(
            t(
              "حدث خطأ أثناء تحميل بياناتك.",
              "An error occurred while loading your information."
            )
          );
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [router, isArabic]);

  async function saveName(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (!name.trim()) {
      setMessage(t("اكتب اسمك أولاً.", "Please enter your name first."));
      return;
    }

    if (!profile || saving) return;

    setSaving(true);

    try {
      const { data, error } = await supabase
        .from("profiles")
        .update({ full_name: name.trim() })
        .eq("id", profile.id)
        .select("id, full_name, grade, created_at")
        .single();

      if (error) {
        setMessage(
          t(
            "لم نتمكن من حفظ الاسم. حاول مرة أخرى.",
            "We couldn't save your name. Please try again."
          )
        );
      } else {
        setProfile(data);
        setName(data.full_name);
        setSuccess(true);
        setMessage(t("تم تحديث اسمك بنجاح.", "Your name was updated successfully."));
      }
    } catch {
      setMessage(t("حدث خطأ أثناء الحفظ.", "An error occurred while saving."));
    } finally {
      setSaving(false);
    }
  }

  async function saveAvatar(choice: string, url: string) {
    if (avatarSaving) return;

    setAvatarSaving(true);
    setMessage("");
    setSuccess(false);

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          avatar_url: url,
          avatar_choice: choice,
        },
      });

      if (error) throw error;

      setAvatarUrl(url);
      setAvatarChoice(choice);
      setSuccess(true);
      setMessage(t("تم حفظ صورتك الشخصية بنجاح!", "Your avatar was saved successfully!"));
    } catch {
      setMessage(
        t(
          "تعذر حفظ الصورة. تأكد من اتصالك بالإنترنت وحاول مجدداً.",
          "Couldn't save your avatar. Check your connection and try again."
        )
      );
    } finally {
      setAvatarSaving(false);
    }
  }

  async function uploadAvatar(file?: File) {
    if (!file || !profile) return;

    if (!file.type.startsWith("image/")) {
      setMessage(t("من فضلك اختر ملف صورة فقط.", "Please choose an image file."));
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setMessage(t("حجم الصورة يجب ألا يتجاوز 3 ميجابايت.", "Image size must not exceed 3 MB."));
      return;
    }

    setAvatarSaving(true);
    setMessage("");
    setSuccess(false);

    try {
      const extension = file.type === "image/png"
        ? "png"
        : file.type === "image/webp"
          ? "webp"
          : "jpg";

      const path = `${profile.id}/avatar-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("student-avatars")
        .upload(path, file, {
          cacheControl: "3600",
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from("student-avatars")
        .getPublicUrl(path);

      const { error: metadataError } = await supabase.auth.updateUser({
        data: {
          avatar_url: data.publicUrl,
          avatar_choice: "uploaded",
        },
      });

      if (metadataError) throw metadataError;

      setAvatarUrl(data.publicUrl);
      setAvatarChoice("uploaded");
      setShowGallery(false);
      setSuccess(true);
      setMessage(t("صورتك الجديدة جاهزة! 🎉", "Your new picture is ready! 🎉"));
    } catch {
      setMessage(
        t(
          "فشل رفع الصورة. تأكد من إعداد مساحة الصور في Supabase.",
          "Image upload failed. Check your Supabase avatar storage setup."
        )
      );
    } finally {
      setAvatarSaving(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function resetAvatar() {
    await saveAvatar("default", "");
  }

  const displayName =
    profile?.full_name?.trim() || t("طالب DURANT", "DURANT Student");

  const initial = displayName.charAt(0).toUpperCase();

  const selectedAvatar = avatars.find((item) => item.id === avatarChoice);
  const visibleAvatars = avatars.filter(
    (item) => filter === "all" || item.gender === filter
  );

  const currentAvatar =
    avatarUrl ||
    (selectedAvatar ? getAvatarUrl(selectedAvatar.seed) : "");

  if (!languageReady || loading) {
    return (
      <main dir={direction} className="flex min-h-screen items-center justify-center bg-[#f1f3f8] text-[#17213d]">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17213d] text-xl font-black text-white shadow-lg">
            D
          </div>
          <p className="mt-5 text-sm font-semibold text-slate-500">
            {t("جاري تحميل بياناتك...", "Loading your information...")}
          </p>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main dir={direction} className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#f1f3f8] px-5 text-center text-[#17213d]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">!</div>
        <h1 className="text-2xl font-black">{t("تعذر تحميل البروفايل", "Unable to load profile")}</h1>
        <p className="max-w-md text-sm leading-7 text-slate-500">{message}</p>
        <button onClick={() => router.push("/dashboard")} className="rounded-xl bg-[#17213d] px-6 py-3 font-bold text-white">
          {t("العودة للوحة الطالب", "Back to Student Dashboard")}
        </button>
      </main>
    );
  }

  return (
    <main dir={direction} className="min-h-screen overflow-hidden bg-[#f1f3f8] px-4 py-6 text-[#17213d] sm:px-7 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <button
          onMouseEnter={() => router.prefetch("/dashboard")}
          onClick={() => router.push("/dashboard")}
          className="mb-7 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-slate-500 transition hover:bg-white hover:text-[#17213d]"
        >
          <span aria-hidden="true">{isArabic ? "→" : "←"}</span>
          {t("العودة إلى لوحة الطالب", "Back to Student Dashboard")}
        </button>

        <header className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            DURANT / STUDENT IDENTITY
          </p>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t("عالمي الشخصي", "My Student Identity")}
          </h1>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            {t("خصص شخصيتك، وخلّي لكل طالب بصمته الخاصة في DURANT.", "Customize your character and make your DURANT identity unique.")}
          </p>
        </header>

        {/* Student identity hero */}
        <section className="relative mb-7 overflow-hidden rounded-[30px] bg-[#17213d] text-white shadow-xl">
          <div className="pointer-events-none absolute -end-24 -top-28 h-80 w-80 rounded-full border-[45px] border-white/[0.035]" />
          <div className="pointer-events-none absolute -bottom-36 -start-20 h-80 w-80 rounded-full bg-blue-400/[0.08] blur-2xl" />

          <div className="relative flex flex-col items-center gap-6 px-6 py-9 text-center sm:flex-row sm:px-10 sm:py-12 sm:text-start">
            <div className="relative">
              <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-br from-sky-400/50 to-violet-400/30 blur-md" />
              <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-[28px] border-2 border-white/25 bg-white/10 shadow-2xl sm:h-36 sm:w-36">
                {currentAvatar ? (
                  <img src={currentAvatar} alt="Student avatar" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-5xl font-black">{initial}</span>
                )}
              </div>
              <span className="absolute -bottom-2 -end-2 flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#17213d] bg-emerald-400 text-lg text-[#17213d]">
                ✦
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-2 text-xs font-black tracking-[0.2em] text-sky-200">
                {t("هويتك في DURANT", "YOUR DURANT IDENTITY")}
              </p>
              <h2 className="break-words text-2xl font-black sm:text-3xl">{displayName}</h2>
              <p className="mt-2 text-sm text-slate-300">
                {grades[profile.grade]?.[isArabic ? "ar" : "en"] || t("طالب DURANT", "DURANT Student")}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold">
                  ✨ {t("عضو في DURANT", "DURANT Member")}
                </span>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-200">
                  ● {t("حساب نشط", "Active Account")}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowGallery(true)}
              className="rounded-2xl bg-white px-6 py-4 text-sm font-black text-[#17213d] shadow-lg transition hover:-translate-y-1 hover:bg-sky-50"
            >
              ✨ {t("غيّر شخصيتك", "Change Avatar")}
            </button>
          </div>
        </section>

        {/* Avatar studio */}
        <section className="mb-7 rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="mb-1 text-xs font-black tracking-widest text-sky-600">AVATAR STUDIO</p>
              <h2 className="text-xl font-black sm:text-2xl">{t("استوديو الشخصية", "Avatar Studio")}</h2>
              <p className="mt-2 text-sm text-slate-500">
                {t("اختار الشخصية اللي تمثلك أو ارفع صورتك الخاصة.", "Choose a character or upload your own picture.")}
              </p>
            </div>
            <span className="w-fit rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-sky-700">
              {t("تخصيص شخصي", "Personal Customization")}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              onClick={() => setShowGallery(true)}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#f8faff] p-5 text-start transition hover:border-sky-300 hover:bg-sky-50"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17213d] text-2xl text-white transition group-hover:scale-105">🎭</span>
              <span>
                <span className="block font-black">{t("اختيار شخصية كرتونية", "Choose a Character")}</span>
                <span className="mt-1 block text-xs text-slate-500">{t("مجموعة شخصيات أولاد وبنات", "Boys and girls character collection")}</span>
              </span>
              <span className="ms-auto text-xl text-slate-400">›</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={avatarSaving}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#f8faff] p-5 text-start transition hover:border-violet-300 hover:bg-violet-50 disabled:opacity-50"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-2xl text-white transition group-hover:scale-105">📸</span>
              <span>
                <span className="block font-black">{t("ارفع صورتك الخاصة", "Upload Your Photo")}</span>
                <span className="mt-1 block text-xs text-slate-500">{t("PNG أو JPG أو WEBP حتى 3MB", "PNG, JPG or WEBP up to 3MB")}</span>
              </span>
              <span className="ms-auto text-xl text-slate-400">›</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => uploadAvatar(e.target.files?.[0])}
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={resetAvatar}
              disabled={avatarSaving || avatarChoice === "default"}
              className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              ↺ {t("استعادة الصورة الافتراضية", "Restore Default Avatar")}
            </button>
            {avatarSaving && (
              <span className="flex items-center gap-2 text-xs font-bold text-sky-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
                {t("جاري حفظ التغييرات...", "Saving changes...")}
              </span>
            )}
          </div>
        </section>

        {/* Personal data */}
        <div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl">▤</div>
              <div>
                <h3 className="font-black">{t("بيانات الطالب", "Student Information")}</h3>
                <p className="mt-1 text-xs text-slate-400">{t("معلومات حسابك الأساسية", "Your basic account details")}</p>
              </div>
            </div>

            <div className="space-y-3">
              <InfoRow label={t("اسم الطالب", "Student Name")} value={profile.full_name || t("غير محدد", "Not specified")} />
              <InfoRow label={t("الصف الدراسي", "Grade")} value={grades[profile.grade]?.[isArabic ? "ar" : "en"] || t("غير محدد", "Not specified")} />
              <InfoRow label={t("البريد الإلكتروني", "Email Address")} value={email} ltr />
              <InfoRow
                label={t("تاريخ إنشاء الحساب", "Account Creation Date")}
                value={new Date(profile.created_at).toLocaleDateString(isArabic ? "ar-EG" : "en-US", { year: "numeric", month: "long", day: "numeric" })}
              />
            </div>
          </section>

          <section className="h-fit rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef1f8] text-xl">✎</div>
              <div>
                <h3 className="font-black">{t("تعديل الاسم", "Edit Name")}</h3>
                <p className="mt-1 text-xs text-slate-400">{t("حدّث الاسم الظاهر في حسابك", "Update your account display name")}</p>
              </div>
            </div>

            <form onSubmit={saveName} className="space-y-4">
              <label htmlFor="profile-name" className="block text-sm font-bold text-slate-600">
                {t("الاسم الجديد", "New Name")}
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("اكتب اسمك بالكامل", "Enter your full name")}
                maxLength={100}
                className="w-full rounded-xl border border-slate-200 bg-[#f8f9fc] px-4 py-4 text-[#17213d] outline-none transition placeholder:text-slate-400 focus:border-[#263657] focus:bg-white focus:ring-4 focus:ring-[#17213d]/5"
              />
              <button
                type="submit"
                disabled={saving || !name.trim() || name.trim() === profile.full_name}
                className="w-full rounded-xl bg-[#17213d] px-6 py-4 font-black text-white shadow-sm transition hover:bg-[#263657] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? t("جاري الحفظ...", "Saving...") : t("حفظ الاسم", "Save Name")}
              </button>
            </form>

            <div className="mt-6 rounded-2xl bg-[#f5f6fa] p-4">
              <p className="text-xs leading-6 text-slate-500">
                {t("سيظهر اسمك المحدّث في حسابك على المنصة.", "Your updated name will appear across your platform account.")}
              </p>
            </div>
          </section>
        </div>

        {message && (
          <div
            role="status"
            className={`mt-6 rounded-2xl p-4 text-center text-sm font-bold ${
              success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
            }`}
          >
            {message}
          </div>
        )}

        <footer className="py-8 text-center text-xs font-medium text-slate-400">
          DURANT Platform © {t("جميع الحقوق محفوظة", "All Rights Reserved")}
        </footer>
      </div>

      {/* Character gallery modal */}
      {showGallery && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1224]/75 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowGallery(false);
          }}
        >
          <section className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-[28px] bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#17213d] px-5 py-5 text-white sm:px-7">
              <div>
                <p className="text-[10px] font-black tracking-[0.2em] text-sky-200">DURANT CHARACTER SELECT</p>
                <h2 className="mt-1 text-xl font-black">{t("اختار بطلك!", "Choose Your Character!")}</h2>
              </div>
              <button
                onClick={() => setShowGallery(false)}
                aria-label={t("إغلاق", "Close")}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl transition hover:bg-white/20"
              >
                ×
              </button>
            </div>

            <div className="max-h-[calc(92vh-90px)] overflow-y-auto p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap gap-2">
                {(["all", "boy", "girl"] as const).map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-full px-5 py-2.5 text-xs font-black transition ${
                      filter === item
                        ? "bg-[#17213d] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {item === "all" ? t("الكل", "All") : item === "boy" ? t("أولاد", "Boys") : t("بنات", "Girls")}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {visibleAvatars.map((avatar) => {
                  const isSelected = avatarChoice === avatar.id && !avatarUrl;

                  return (
                    <button
                      key={avatar.id}
                      onClick={() => saveAvatar(avatar.id, getAvatarUrl(avatar.seed))}
                      disabled={avatarSaving}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-3 text-center transition hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 ${
                        isSelected ? "border-sky-500 bg-sky-50 shadow-md" : "border-slate-100 bg-slate-50 hover:border-slate-300"
                      }`}
                    >
                      <div
                        className="mx-auto mb-3 flex aspect-square w-full max-w-32 items-center justify-center overflow-hidden rounded-2xl"
                        style={{ backgroundColor: avatar.color }}
                      >
                        <img
                          src={getAvatarUrl(avatar.seed)}
                          alt={isArabic ? avatar.nameAr : avatar.nameEn}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-sm font-black text-[#17213d]">
                        {isArabic ? avatar.nameAr : avatar.nameEn}
                      </p>
                      <p className="mt-1 text-[10px] font-bold text-slate-400">
                        {avatar.gender === "boy" ? t("ولد", "Boy") : t("بنت", "Girl")}
                      </p>
                      {isSelected && (
                        <span className="absolute end-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-xs font-black text-white">✓</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <p className="text-xs leading-6 text-slate-500">
                  {t("اختيار الشخصية يحفظها في حسابك تلقائياً. يمكنك تغييرها في أي وقت.", "Your selected character is saved to your account. You can change it anytime.")}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function InfoRow({ label, value, ltr = false }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-[#f8f9fc] p-4">
      <p className="mb-2 text-xs font-semibold text-slate-400">{label}</p>
      <p dir={ltr ? "ltr" : undefined} className={`break-words font-bold text-[#17213d] ${ltr ? "text-left" : ""}`}>
        {value}
      </p>
    </div>
  );
}
