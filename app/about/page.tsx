import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "عن منصة DURANT ومطورها",
  description:
    "تعرف على منصة DURANT التعليمية ومطورها محمد سامح فريد والمنصة التعليمية المتخصصة في التاريخ والجغرافيا والدراسات الاجتماعية.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "عن منصة DURANT ومطورها",
    description:
      "منصة DURANT التعليمية من تطوير محمد سامح فريد مع مستر أمير عبد الناصر.",
    url: "https://durant-rose.vercel.app/about",
    siteName: "DURANT",
    locale: "ar_EG",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DURANT",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  url: "https://durant-rose.vercel.app/",
  description:
    "منصة تعليمية متخصصة في الدراسات الاجتماعية والتاريخ والجغرافيا.",
  author: {
    "@type": "Person",
    name: "محمد سامح فريد",
    jobTitle: "مطور منصة DURANT",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f1f3fb] px-5 py-16 text-[#17213d] dark:bg-[#101729] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-4xl">
        <a
          href="/"
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-[#17213d]/15 px-5 py-3 text-sm font-bold transition hover:-translate-y-1 hover:shadow-lg dark:border-white/15"
        >
          ← العودة إلى الرئيسية
        </a>

        <section className="overflow-hidden rounded-[32px] border border-[#c9a45c]/30 bg-white p-7 shadow-2xl shadow-[#17213d]/10 dark:bg-[#17213d] sm:p-12">
          <div className="mb-7 inline-flex rounded-full border border-[#c9a45c]/40 bg-[#c9a45c]/10 px-4 py-2 text-sm font-bold text-[#a47a2e] dark:text-[#e5c47d]">
            منصة DURANT التعليمية
          </div>

          <h1 className="mb-6 text-4xl font-black leading-tight sm:text-6xl">
            عن منصة <span className="text-[#b28a43]">DURANT</span>
          </h1>

          <p className="mb-12 text-lg leading-9 text-slate-600 dark:text-slate-300">
            DURANT منصة تعليمية تهدف إلى تقديم تجربة تعليمية تفاعلية
            وممتعة متخصصة في الدراسات الاجتماعية والتاريخ والجغرافيا
            مع مستر أمير عبد الناصر.
          </p>

          <div className="rounded-3xl border border-[#c9a45c]/40 bg-[#f8f6f0] p-7 dark:bg-[#101729] sm:p-9">
            <p className="mb-4 text-sm font-bold text-[#a47a2e] dark:text-[#e5c47d]">
              مطور المنصة
            </p>

            <h2 className="mb-4 text-3xl font-black sm:text-4xl">
              محمد سامح فريد
            </h2>

            <p className="text-base leading-8 text-slate-700 dark:text-slate-300">
              تم تطوير منصة DURANT التعليمية بواسطة المبرمج محمد سامح فريد
              الذي عمل على بناء وتطوير المنصة وتجربتها الرقمية لتقديم
              بيئة تعليمية تفاعلية للطلاب.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-[#17213d]/10 p-7 dark:border-white/10">
            <p className="mb-3 text-sm font-bold text-[#b28a43]">
              المحتوى التعليمي
            </p>
            <h2 className="mb-3 text-2xl font-extrabold">
              مستر أمير عبد الناصر
            </h2>
            <p className="leading-8 text-slate-600 dark:text-slate-300">
              يقدم مستر أمير عبد الناصر المحتوى التعليمي المتخصص
              في الدراسات الاجتماعية والتاريخ والجغرافيا عبر منصة DURANT.
            </p>
          </div>
        </section>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          DURANT Educational Platform
        </p>
      </div>
    </main>
  );
}
