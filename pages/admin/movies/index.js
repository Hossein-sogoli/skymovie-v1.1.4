import { useState, useEffect, useMemo } from "react";
import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import { withAdmin } from "@/lib/withAdmin";

/* ---------- استایل‌های مشترک ---------- */
const inputClass =
  "w-full bg-gray-800 p-3 rounded-xl border border-gray-700 focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/15 outline-none transition-all text-sm text-zinc-100 placeholder:text-zinc-600";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  plus: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m7.5-7.5h-15"
      />
    </svg>
  ),
  search: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
    </svg>
  ),
  edit: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
      />
    </svg>
  ),
  trash: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
      />
    </svg>
  ),
  external: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
      />
    </svg>
  ),
  video: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      className="w-5 h-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
      />
    </svg>
  ),
  star: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
    >
      <path
        fillRule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        clipRule="evenodd"
      />
    </svg>
  ),
  alert: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      className="w-4 h-4 shrink-0"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
      />
    </svg>
  ),
};

const Spinner = (
  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
  </svg>
);

/* ---------- کارت آماری قابل کلیک (فیلتر سریع) ---------- */
function StatCard({ label, value, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-right p-4 rounded-2xl border transition-colors cursor-pointer ${
        active
          ? "bg-amber-500/10 border-amber-500/30"
          : "bg-gray-900 border-gray-800 hover:border-gray-700"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className={`text-xs font-medium ${
            active ? "text-amber-400" : "text-zinc-400"
          }`}
        >
          {label}
        </span>
        <span className={active ? "text-amber-400" : "text-zinc-600"}>
          {Icon.video}
        </span>
      </div>
      <p
        className={`text-2xl font-black tabular-nums ${
          active ? "text-amber-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </button>
  );
}

function AdminMovies({ session }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchMovies = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/movies");
      const text = await res.text();
      let json = {};
      try {
        json = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(`پاسخ نامعتبر از سرور (کد ${res.status})`);
      }
      if (!res.ok) {
        throw new Error(json.error || `خطای سرور (کد ${res.status})`);
      }
      setMovies(json.data || []);
    } catch (err) {
      setError(err.message || "خطا در دریافت فیلم‌ها");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/movies/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const text = await res.text();
        let json = {};
        try {
          json = text ? JSON.parse(text) : {};
        } catch {}
        throw new Error(json.error || "خطا در حذف فیلم");
      }
      setMovies((prev) => prev.filter((m) => m.id !== id));
      setDeleteTarget(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return movies.filter((m) => {
      const matchesSearch =
        !q ||
        (m.title || "").toLowerCase().includes(q) ||
        (m.genreOne || "").toLowerCase().includes(q) ||
        (m.genreTwo || "").toLowerCase().includes(q) ||
        (m.country || "").toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === "all" || m.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [movies, searchQuery, categoryFilter]);

  const stats = useMemo(
    () => ({
      total: movies.length,
      cinema: movies.filter((m) => m.category === "سینمایی").length,
      series: movies.filter((m) => m.category === "سریال").length,
      mini: movies.filter((m) => m.category === "مینی سریال").length,
      animation: movies.filter((m) => m.category === "انیمیشن").length,
    }),
    [movies]
  );

  const hasActiveFilter = searchQuery.trim() || categoryFilter !== "all";

  return (
    <>
      <Head>
        <title>مدیریت فیلم‌ها | اسکای مووی</title>
      </Head>

      <AdminLayout session={session} active="movies">
        {/* ---------- سربرگ ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              مدیریت فیلم‌ها
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              {movies.length > 0
                ? `${movies.length} فیلم در دیتابیس ثبت شده است`
                : "مدیریت، ویرایش و انتشار فیلم‌های سایت"}
            </p>
          </div>
          <Link
            href="/admin/movies/new"
            className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
          >
            {Icon.plus}
            افزودن فیلم جدید
          </Link>
        </div>

        {/* ---------- فیلتر سریع با کارت‌های آماری ---------- */}
        {!loading && !error && movies.length > 0 && (
          <div className="grid grid-cols sm:grid-cols-5 gap-3 mb-6">
            <StatCard
              label="همه فیلم‌ها"
              value={stats.total}
              active={categoryFilter === "all"}
              onClick={() => setCategoryFilter("all")}
            />
            <StatCard
              label="سینمایی"
              value={stats.cinema}
              active={categoryFilter === "سینمایی"}
              onClick={() => setCategoryFilter("سینمایی")}
            />
            <StatCard
              label="سریال و مینی‌سریال"
              value={stats.series}
              active={
                categoryFilter === "سریال" || categoryFilter === "مینی سریال"
              }
              onClick={() => setCategoryFilter("سریال")}
            />
            <StatCard
              label="انیمیشن"
              value={stats.animation}
              active={categoryFilter === "انیمیشن"}
              onClick={() => setCategoryFilter("انیمیشن")}
            />
          </div>
        )}

        {/* ---------- نوار جستجو و فیلتر ---------- */}
        {!loading && !error && movies.length > 0 && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none">
                  {Icon.search}
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در عنوان، ژانر یا کشور..."
                  className={`${inputClass} pr-10`}
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className={`${inputClass} sm:w-52 cursor-pointer`}
              >
                <option value="all">همه دسته‌بندی‌ها</option>
                <option value="سینمایی">سینمایی</option>
                <option value="سریال">سریال</option>
                <option value="مینی سریال">مینی سریال</option>
                <option value="انیمیشن">انیمیشن</option>
              </select>
            </div>

            {hasActiveFilter && (
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-800">
                <span className="text-xs text-zinc-500">
                  {filteredMovies.length} نتیجه از {movies.length} فیلم
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setCategoryFilter("all");
                  }}
                  className="text-xs text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  پاک کردن فیلترها
                </button>
              </div>
            )}
          </div>
        )}

        {/* ---------- خطا ---------- */}
        {error && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-300 p-3.5 rounded-xl text-sm mb-6">
            {Icon.alert}
            <span>{error}</span>
            <button
              type="button"
              onClick={fetchMovies}
              className="mr-auto text-xs underline hover:no-underline cursor-pointer"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {/* ---------- محتوای اصلی ---------- */}
        {loading ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-16 text-center">
            <div className="inline-flex items-center gap-3 text-zinc-400">
              {Spinner}
              <span className="text-sm">در حال بارگذاری فیلم‌ها...</span>
            </div>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl py-16 px-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-800 border border-gray-700 text-zinc-500 mb-4">
              {movies.length === 0 ? Icon.video : Icon.search}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              {movies.length === 0
                ? "هنوز فیلمی ثبت نشده"
                : "نتیجه‌ای یافت نشد"}
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
              {movies.length === 0
                ? "برای شروع، اولین فیلم سایت را با دکمه «افزودن فیلم جدید» ثبت کنید."
                : "با تغییر عبارت جستجو یا دسته‌بندی، فیلترها را تنظیم کنید."}
            </p>
            {movies.length === 0 ? (
              <Link
                href="/admin/movies/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
              >
                {Icon.plus}
                افزودن اولین فیلم
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("all");
                }}
                className="text-sm text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
              >
                پاک کردن فیلترها
              </button>
            )}
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-right min-w-[720px]">
                <thead className="bg-gray-800/50 border-b border-gray-800">
                  <tr className="text-zinc-400 text-xs">
                    <th className="p-4 font-medium text-right w-16">شناسه</th>
                    <th className="p-4 font-medium text-right">فیلم</th>
                    <th className="p-4 font-medium text-right w-32">
                      دسته‌بندی
                    </th>
                    <th className="p-4 font-medium text-right w-24">امتیاز</th>
                    <th className="p-4 font-medium text-right w-36">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {filteredMovies.map((m) => (
                    <tr
                      key={m.id}
                      className="hover:bg-gray-800/40 transition-colors group"
                    >
                      <td className="p-4">
                        <span className="text-zinc-500 font-mono text-xs tabular-nums">
                          #{m.id}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-14 rounded-lg overflow-hidden bg-gray-800 border border-gray-700 shrink-0">
                            {m.img ? (
                              <img
                                src={m.img}
                                alt={m.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                {Icon.video}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-zinc-100 truncate group-hover:text-amber-400 transition-colors">
                              {m.title}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-zinc-500 flex-wrap">
                              {m.genreOne && <span>{m.genreOne}</span>}
                              {m.genreTwo && (
                                <>
                                  <span className="text-zinc-700">•</span>
                                  <span>{m.genreTwo}</span>
                                </>
                              )}
                              {m.country && (
                                <>
                                  <span className="text-zinc-700">•</span>
                                  <span>{m.country}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        {m.category ? (
                          <span className="inline-block text-[11px] font-medium text-zinc-300 bg-gray-800 border border-gray-700 px-2.5 py-0.5 rounded-full">
                            {m.category}
                          </span>
                        ) : (
                          <span className="text-zinc-600">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        {m.score && m.score !== "*" ? (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-bold tabular-nums">
                            {Icon.star}
                            <span>{m.score}</span>
                          </span>
                        ) : (
                          <span className="text-zinc-600">—</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <Link
                            href={`/admin/movies/${m.id}`}
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-400 hover:bg-gray-700 transition-colors"
                            title="ویرایش"
                            aria-label="ویرایش"
                          >
                            {Icon.edit}
                          </Link>
                          <Link
                            href={`/movies/${m.id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-gray-700 transition-colors"
                            title="مشاهده در سایت"
                            aria-label="مشاهده در سایت"
                          >
                            {Icon.external}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(m)}
                            disabled={deleting}
                            className="p-1.5 rounded-lg text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-40"
                            title="حذف"
                            aria-label="حذف"
                          >
                            {Icon.trash}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------- مودال تایید حذف ---------- */}
        {deleteTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => !deleting && setDeleteTarget(null)}
            />
            <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 shrink-0">
                  {Icon.trash}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white">حذف فیلم</h3>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    آیا از حذف فیلم «{deleteTarget.title}» مطمئن هستید؟ این
                    عملیات قابل بازگشت نیست و فیلم از تمام صفحات سایت حذف
                    می‌شود.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 mt-6 justify-end">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  disabled={deleting}
                  className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-zinc-200 text-sm transition-colors disabled:opacity-50 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(deleteTarget.id)}
                  disabled={deleting}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {deleting ? (
                    <>
                      {Spinner}
                      در حال حذف...
                    </>
                  ) : (
                    <>
                      {Icon.trash}
                      حذف فیلم
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </AdminLayout>
    </>
  );
}

export const getServerSideProps = withAdmin();

export default AdminMovies;
