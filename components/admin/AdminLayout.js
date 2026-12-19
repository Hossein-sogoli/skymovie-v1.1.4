import { useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  dashboard: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
    </svg>
  ),
  movies: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  articles: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  external: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  logout: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
  ),
  menu: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  close: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
};

export default function AdminLayout({ session, children, active }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/admin", label: "داشبورد", key: "dashboard", icon: Icon.dashboard },
    { href: "/admin/movies", label: "مدیریت فیلم‌ها", key: "movies", icon: Icon.movies },
    { href: "/admin/articles", label: "مدیریت مقالات", key: "articles", icon: Icon.articles },
  ];

  const initials = (session?.user?.name || "A").trim().charAt(0).toUpperCase();
  const roleLabel =
    session?.user?.role === "admin"
      ? "مدیر ارشد"
      : session?.user?.role || "ادمین";

  /* ---------- محتوای مشترک منو (سایدبار دسکتاپ و دراور موبایل) ---------- */
  const NavContent = ({ onNavigate }) => (
    <nav className="space-y-1">
      {links.map((l) => {
        const isActive = active === l.key;
        return (
          <Link
            key={l.key}
            href={l.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors border ${
              isActive
                ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                : "text-zinc-400 hover:text-white hover:bg-gray-800 border-transparent"
            }`}
          >
            {l.icon}
            <span>{l.label}</span>
          </Link>
        );
      })}

      <div className="pt-3 mt-3 border-t border-gray-800">
        <Link
          href="/"
          target="_blank"
          onClick={onNavigate}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-400 hover:text-white hover:bg-gray-800 transition-colors border border-transparent"
        >
          {Icon.external}
          <span>مشاهده سایت</span>
        </Link>
      </div>
    </nav>
  );

  /* ---------- کارت کاربر (پایین سایدبار و دراور) ---------- */
  const UserCard = () => (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-amber-500 text-black font-black flex items-center justify-center shrink-0">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white truncate">
            {session?.user?.name || "مدیر"}
          </p>
          <p className="text-[11px] text-zinc-500 truncate">{roleLabel}</p>
        </div>
      </div>
      <button
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-3 w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
      >
        {Icon.logout}
        خروج از حساب
      </button>
    </div>
  );

  return (
    <div
      className="min-h-screen text-zinc-100 flex flex-col lg:flex-row"
      dir="rtl"
    >
      {/* ---------- سایدبار دسکتاپ ---------- */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-gray-900 border-l border-gray-800 p-5 justify-between sticky top-0 h-screen">
        <div>
          <Link href="/admin" className="flex items-center gap-2 px-2 mb-8">
            <span className="text-xl font-black text-white">اسکای</span>
            <span className="text-xl font-black text-amber-400">مووی</span>
            <span className="text-[10px] bg-gray-800 text-zinc-400 border border-gray-700 px-2 py-0.5 rounded-full font-bold mr-1">
              ادمین
            </span>
          </Link>

          <NavContent />
        </div>

        <UserCard />
      </aside>

      {/* ---------- هدر موبایل ---------- */}
      <div className="lg:hidden sticky top-0 z-40 bg-gray-900/95 backdrop-blur-md border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-1.5">
          <span className="text-lg font-black text-white">اسکای</span>
          <span className="text-lg font-black text-amber-400">مووی</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-gray-800 text-zinc-300 hover:bg-gray-700 transition-colors"
          aria-label="منو"
        >
          {mobileOpen ? Icon.close : Icon.menu}
        </button>
      </div>

      {/* ---------- دراور موبایل ---------- */}
      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="lg:hidden fixed top-0 right-0 h-full w-72 z-50 bg-gray-900 border-l border-gray-800 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="text-lg font-black text-white">اسکای</span>
                  <span className="text-lg font-black text-amber-400">مووی</span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg bg-gray-800 text-zinc-300"
                  aria-label="بستن منو"
                >
                  {Icon.close}
                </button>
              </div>

              <NavContent onNavigate={() => setMobileOpen(false)} />
            </div>

            <UserCard />
          </aside>
        </>
      )}

      {/* ---------- محتوای اصلی ---------- */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-x-auto">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}