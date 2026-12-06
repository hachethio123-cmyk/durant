
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const menuItems = [
  { label: "الرئيسية", icon: "🏠", href: "/dashboard" },
  { label: "الصفوف الدراسية", icon: "📚", href: "/dashboard#grades" },
  { label: "الملف الشخصي", icon: "👤", href: "/profile" },
];

export default function StudentSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setLoggingOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed right-4 top-4 z-50 rounded-xl border border-slate-700 bg-slate-900 p-3 text-white shadow-lg md:hidden"
        aria-label="فتح القائمة"
      >
        ☰
      </button>

      {mobileOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-slate-800 bg-slate-900 p-5 transition-transform duration-300 md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b border-slate-800 pb-6 text-center">
          <h1 className="text-3xl font-black tracking-wider text-yellow-400">
            DURANT
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            منصة ديورانت التعليمية
          </p>
        </div>

        <nav className="mt-7 flex-1 space-y-2">
          {menuItems.map((item) => {
            const active =
              item.href === "/dashboard#grades"
                ? false
                : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 font-bold transition ${
                  active
                    ? "bg-yellow-400 text-slate-950"
                    : "text-slate-300 hover:bg-slate-800 hover:text-yellow-400"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-xl border border-red-500/30 px-4 py-3 font-bold text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
        >
          {loggingOut ? "جارٍ تسجيل الخروج..." : "🚪 تسجيل الخروج"}
        </button>

        <p className="mt-5 text-center text-xs text-slate-500">
          © DURANT
        </p>
      </aside>
    </>
  );
}
