import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import { withAdmin } from "@/lib/withAdmin";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import Article from "@/models/Article";
import Favorite from "@/models/Favorite";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  video: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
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
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
  ),
  external: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  list: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  ),
  plus: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  chevron: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
  ),
};

function AdminDashboard({
  session,
  stats = { movies: 0, articles: 0, news: 0, favorites: 0 },
  recentMovies = [],
  recentArticles = [],
}) {
  /* ---------- کارت‌های آماری (همگی خنثی) ---------- */
  const statCards = [
    {
      label: "کل فیلم‌ها",
      desc: "سینمایی، سریال و انیمیشن ثبت‌شده در دیتابیس",
      value: stats.movies,
      icon: Icon.video,
    },
    {
      label: "مقالات تحلیلی",
      desc: "نقدها و یادداشت‌های منتشرشده در بخش مقالات",
      value: stats.articles,
      icon: Icon.doc,
    },
    {
      label: "اخبار سینما",
      desc: "خبرهای کوتاه و گزارش‌های بخش اخبار",
      value: stats.news,
      icon: Icon.news,
    },
    {
      label: "فیلم‌های محبوب",
      desc: "آیتم‌های نمایش‌داده‌شده در بخش «محبوب‌ترین‌ها»",
      value: stats.favorites,
      icon: Icon.star,
    },
  ];

  return (
    <>
      <Head>
        <title>داشبورد مدیریت | اسکای مووی</title>
      </Head>

      <AdminLayout session={session} active="dashboard">
        {/* ---------- سربرگ ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl text-white">
              داشبورد مدیریت
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              خوش آمدی {session?.user?.name || "مدیر"} — نمای کلی محتوای سایت و
              میانبرهای مدیریتی
            </p>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 transition-colors"
          >
            {Icon.external}
            <span>مشاهده سایت</span>
          </Link>
        </div>

        {/* ---------- کارت‌های آماری ---------- */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5 mb-8">
          {statCards.map((c) => (
            <div
              key={c.label}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl border border-gray-700 bg-gray-800 text-zinc-300">
                  {c.icon}
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                  {c.value}
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-zinc-200">
                {c.label}
              </p>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- بخش‌های اصلی ---------- */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          {/* فیلم‌ها */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-7 flex flex-col">
            <div className="flex items-start justify-between mb-5">
              <div className="p-3 rounded-2xl bg-gray-800 border border-gray-700 text-zinc-300">
                {Icon.video}
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>{stats.movies} فیلم</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>{stats.favorites} محبوب</span>
              </div>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">مدیریت فیلم‌ها</h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1">
              فیلم‌های جدید را اضافه کنید، پوستر و اطلاعات آن‌ها را ویرایش کنید و
              دسته‌بندی، ژانر، امتیاز و مودهای پیشنهادی سیستم را تنظیم نمایید.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/movies"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 font-medium transition-colors"
              >
                {Icon.list}
                <span>لیست فیلم‌ها</span>
              </Link>
              <Link
                href="/admin/movies/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
              >
                {Icon.plus}
                <span>افزودن فیلم</span>
              </Link>
            </div>
          </div>

          {/* مقالات */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-7 flex flex-col">
            <div className="flex items-start justify-between mb-5">
              <div className="p-3 rounded-2xl bg-gray-800 border border-gray-700 text-zinc-300">
                {Icon.doc}
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>{stats.articles} مقاله</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>{stats.news} خبر</span>
              </div>
            </div>

            <h2 className="text-xl font-bold text-white mb-2">
              مدیریت مقالات و اخبار
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6 flex-1">
              نقد فیلم، مقاله‌های تحلیلی و اخبار سینما را منتشر کنید؛ محتوای هر
              مقاله را با پاراگراف و تصویر بچینید، نویسنده و زمان مطالعه را
              مشخص کنید و نوع انتشار آن را تعیین نمایید.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/articles"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 font-medium transition-colors"
              >
                {Icon.list}
                <span>لیست مقالات</span>
              </Link>
              <Link
                href="/admin/articles/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-sm transition-colors"
              >
                {Icon.plus}
                <span>مقاله جدید</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ---------- آخرین محتواها ---------- */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* آخرین فیلم‌ها */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5 text-zinc-400">
                {Icon.video}
                <h3 className="text-base font-bold text-white">
                  آخرین فیلم‌های ثبت‌شده
                </h3>
              </div>
              <Link
                href="/admin/movies"
                className="text-xs text-zinc-400 hover:text-amber-400 transition-colors"
              >
                مشاهده همه ←
              </Link>
            </div>

            {recentMovies.length === 0 ? (
              <div className="text-sm text-zinc-500 py-8 text-center border border-dashed border-gray-800 rounded-2xl">
                هنوز فیلمی ثبت نشده است. از دکمه «افزودن فیلم» شروع کنید.
              </div>
            ) : (
              <ul className="space-y-1.5">
                {recentMovies.map((m) => (
                  <li key={m.id}>
                    <Link
                      href={`/admin/movies/${m.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gray-800 transition-colors group"
                    >
                      {m.img ? (
                        <img
                          src={m.img}
                          alt={m.title}
                          referrerPolicy="no-referrer"
                          className="w-9 h-12 rounded-lg object-cover border border-gray-800 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-12 rounded-lg bg-gray-800 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-zinc-200 truncate group-hover:text-amber-400 transition-colors">
                          {m.title}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {m.category || "سینمایی"}
                          {m.score && m.score !== "*"
                            ? ` • امتیاز ${m.score}`
                            : ""}
                        </p>
                      </div>
                      <span className="text-zinc-600 group-hover:text-amber-400 transition-colors shrink-0">
                        {Icon.chevron}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* آخرین مقالات */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5 text-zinc-400">
                {Icon.doc}
                <h3 className="text-base font-bold text-white">
                  آخرین مقالات و اخبار
                </h3>
              </div>
              <Link
                href="/admin/articles"
                className="text-xs text-zinc-400 hover:text-amber-400 transition-colors"
              >
                مشاهده همه ←
              </Link>
            </div>

            {recentArticles.length === 0 ? (
              <div className="text-sm text-zinc-500 py-8 text-center border border-dashed border-gray-800 rounded-2xl">
                هنوز مقاله یا خبری ثبت نشده است. از دکمه «مقاله جدید» شروع کنید.
              </div>
            ) : (
              <ul className="space-y-1.5">
                {recentArticles.map((a) => (
                  <li key={a.id}>
                    <Link
                      href={`/admin/articles/${a.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gray-800 transition-colors group"
                    >
                      {a.img ? (
                        <img
                          src={a.img}
                          alt={a.title}
                          referrerPolicy="no-referrer"
                          className="w-9 h-12 rounded-lg object-cover border border-gray-800 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-12 rounded-lg bg-gray-800 shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-zinc-200 truncate group-hover:text-amber-400 transition-colors">
                          {a.title}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">
                          {a.type === "cinemaNews" ? "خبر سینما" : "مقاله"}
                        </p>
                      </div>
                      <span className="text-zinc-600 group-hover:text-amber-400 transition-colors shrink-0">
                        {Icon.chevron}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
}

/* ---------- دریافت آمار و آخرین محتوا از MongoDB ---------- */
export const getServerSideProps = withAdmin(async () => {
  try {
    await dbConnect();

    const [
      movies,
      articles,
      news,
      favorites,
      recentMovies,
      recentArticles,
    ] = await Promise.all([
      Movie.countDocuments(),
      Article.countDocuments({ type: "article" }),
      Article.countDocuments({ type: "cinemaNews" }),
      Favorite.countDocuments(),
      Movie.find(
        {},
        { id: 1, title: 1, img: 1, category: 1, score: 1 }
      )
        .sort({ id: -1 })
        .limit(4)
        .lean(),
      Article.find({}, { id: 1, title: 1, img: 1, type: 1 })
        .sort({ id: -1 })
        .limit(4)
        .lean(),
    ]);

    const serialize = (arr) => arr.map(({ _id, ...rest }) => rest);

    return {
      props: {
        stats: { movies, articles, news, favorites },
        recentMovies: serialize(recentMovies),
        recentArticles: serialize(recentArticles),
      },
    };
  } catch (err) {
    console.error("Dashboard stats error:", err);
    return {
      props: {
        stats: { movies: 0, articles: 0, news: 0, favorites: 0 },
        recentMovies: [],
        recentArticles: [],
      },
    };
  }
});

export default AdminDashboard;