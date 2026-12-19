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
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  search: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  ),
  edit: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  ),
  trash: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  ),
  external: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  doc: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  news: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
    </svg>
  ),
  alert: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
    </svg>
  ),
};

const Spinner = (
  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

/* ---------- کارت آماری قابل کلیک (فیلتر سریع) ---------- */
function StatCard({ label, value, active, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-right p-3.5 sm:p-4 rounded-2xl border transition-colors cursor-pointer ${
        active
          ? "bg-amber-500/10 border-amber-500/30"
          : "bg-gray-900 border-gray-800 hover:border-gray-700"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className={`text-[11px] sm:text-xs font-medium ${
            active ? "text-amber-400" : "text-zinc-400"
          }`}
        >
          {label}
        </span>
        <span className={active ? "text-amber-400" : "text-zinc-600"}>
          {icon}
        </span>
      </div>
      <p
        className={`text-xl sm:text-2xl font-black tabular-nums ${
          active ? "text-amber-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </button>
  );
}

/* ---------- بج نوع محتوا ---------- */
function TypeBadge({ type }) {
  const isNews = type === "cinemaNews";
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
        isNews
          ? "text-amber-400 bg-amber-500/10 border-amber-500/30"
          : "text-zinc-300 bg-gray-800 border-gray-700"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isNews ? "bg-amber-400" : "bg-zinc-500"
        }`}
      />
      {isNews ? "خبر سینما" : "مقاله"}
    </span>
  );
}

function AdminArticles({ session }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchArticles = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/articles");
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
      setArticles(json.data || []);
    } catch (err) {
      setError(err.message || "خطا در دریافت مقالات");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const text = await res.text();
        let json = {};
        try {
          json = text ? JSON.parse(text) : {};
        } catch {}
        throw new Error(json.error || "خطا در حذف مقاله");
      }
      setArticles((prev) => prev.filter((a) => a.id !== id));
      setDeleteTarget(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesSearch =
        !q ||
        (a.title || "").toLowerCase().includes(q) ||
        (a.Author || "").toLowerCase().includes(q);
      const matchesType = typeFilter === "all" || a.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [articles, searchQuery, typeFilter]);

  const stats = useMemo(
    () => ({
      total: articles.length,
      article: articles.filter((a) => a.type !== "cinemaNews").length,
      news: articles.filter((a) => a.type === "cinemaNews").length,
    }),
    [articles]
  );

  const hasActiveFilter = searchQuery.trim() || typeFilter !== "all";

  return (
    <>
      <Head>
        <title>مدیریت مقالات | اسکای مووی</title>
      </Head>

      <AdminLayout session={session} active="articles">
        {/* ---------- سربرگ ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              مدیریت مقالات و اخبار
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              {articles.length > 0
                ? `${articles.length} محتوا در دیتابیس ثبت شده است`
                : "انتشار نقد فیلم، مقالات تحلیلی و اخبار سینما"}
            </p>
          </div>
          <Link
            href="/admin/articles/new"
            className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
          >
            {Icon.plus}
            مقاله جدید
          </Link>
        </div>

        {/* ---------- فیلتر سریع با کارت‌های آماری ---------- */}
        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            <StatCard
              label="همه محتواها"
              value={stats.total}
              icon={Icon.doc}
              active={typeFilter === "all"}
              onClick={() => setTypeFilter("all")}
            />
            <StatCard
              label="مقاله"
              value={stats.article}
              icon={Icon.doc}
              active={typeFilter === "article"}
              onClick={() => setTypeFilter("article")}
            />
            <StatCard
              label="خبر سینما"
              value={stats.news}
              icon={Icon.news}
              active={typeFilter === "cinemaNews"}
              onClick={() => setTypeFilter("cinemaNews")}
            />
          </div>
        )}

        {/* ---------- نوار جستجو و فیلتر ---------- */}
        {!loading && !error && articles.length > 0 && (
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
                  placeholder="جستجو در عنوان یا نویسنده..."
                  className={`${inputClass} pr-10`}
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className={`${inputClass} sm:w-52 cursor-pointer`}
              >
                <option value="all">همه انواع محتوا</option>
                <option value="article">مقاله</option>
                <option value="cinemaNews">خبر سینما</option>
              </select>
            </div>

            {hasActiveFilter && (
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-800">
                <span className="text-xs text-zinc-500">
                  {filteredArticles.length} نتیجه از {articles.length} محتوا
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setTypeFilter("all");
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
              onClick={fetchArticles}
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
              <span className="text-sm">در حال بارگذاری مقالات...</span>
            </div>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl py-16 px-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-800 border border-gray-700 text-zinc-500 mb-4">
              {articles.length === 0 ? Icon.doc : Icon.search}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              {articles.length === 0
                ? "هنوز مقاله‌ای ثبت نشده"
                : "نتیجه‌ای یافت نشد"}
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
              {articles.length === 0
                ? "برای شروع، اولین مقاله یا خبر را با دکمه «مقاله جدید» منتشر کنید."
                : "با تغییر عبارت جستجو یا نوع محتوا، فیلترها را تنظیم کنید."}
            </p>
            {articles.length === 0 ? (
              <Link
                href="/admin/articles/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
              >
                {Icon.plus}
                انتشار اولین مقاله
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setTypeFilter("all");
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
              <table className="w-full text-sm text-right min-w-[760px]">
                <thead className="bg-gray-800/50 border-b border-gray-800">
                  <tr className="text-zinc-400 text-xs">
                    <th className="p-4 font-medium text-right w-16">شناسه</th>
                    <th className="p-4 font-medium text-right">عنوان</th>
                    <th className="p-4 font-medium text-right w-32">نوع</th>
                    <th className="p-4 font-medium text-right w-28">تاریخ</th>
                    <th className="p-4 font-medium text-right w-36">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {filteredArticles.map((a) => {
                    const isNews = a.type === "cinemaNews";
                    const publicPath = isNews
                      ? `/news/${a.id}`
                      : `/articles/${a.id}`;
                    return (
                      <tr
                        key={a.id}
                        className="hover:bg-gray-800/40 transition-colors group"
                      >
                        <td className="p-4">
                          <span className="text-zinc-500 font-mono text-xs tabular-nums">
                            #{a.id}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-10 rounded-lg overflow-hidden bg-gray-800 border border-gray-700 shrink-0">
                              {a.img ? (
                                <img
                                  src={a.img}
                                  alt={a.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                  }}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                  {Icon.doc}
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-zinc-100 truncate group-hover:text-amber-400 transition-colors">
                                {a.title}
                              </p>
                              <div className="flex items-center gap-1.5 mt-1 text-[11px] text-zinc-500 flex-wrap">
                                {a.Author && <span>{a.Author}</span>}
                                {a.readingTime && (
                                  <>
                                    <span className="text-zinc-700">•</span>
                                    <span className="truncate max-w-[200px]">
                                      {a.readingTime}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <TypeBadge type={a.type} />
                        </td>
                        <td className="p-4">
                          {a.Date ? (
                            <span className="text-zinc-400 text-xs tabular-nums">
                              {a.Date}
                            </span>
                          ) : (
                            <span className="text-zinc-600">—</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <Link
                              href={`/admin/articles/${a.id}`}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-400 hover:bg-gray-700 transition-colors"
                              title="ویرایش"
                              aria-label="ویرایش"
                            >
                              {Icon.edit}
                            </Link>
                            <Link
                              href={publicPath}
                              target="_blank"
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-gray-700 transition-colors"
                              title="مشاهده در سایت"
                              aria-label="مشاهده در سایت"
                            >
                              {Icon.external}
                            </Link>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(a)}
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
                    );
                  })}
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
                  <h3 className="text-lg font-bold text-white">
                    حذف {deleteTarget.type === "cinemaNews" ? "خبر" : "مقاله"}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    آیا از حذف «{deleteTarget.title}» مطمئن هستید؟ این عملیات
                    قابل بازگشت نیست و محتوا از تمام صفحات سایت حذف می‌شود.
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
                      حذف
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

export default AdminArticles;