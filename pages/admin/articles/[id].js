import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import ArticleForm from "@/components/admin/ArticleForm";
import { withAdmin } from "@/lib/withAdmin";
import dbConnect from "@/lib/mongodb";
import { cleanOne } from "@/lib/clean";
import Article from "@/models/Article";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  edit: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  ),
  external: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  ),
  back: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      {/* در RTL، فلش بازگشت به سمت راست است */}
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18m0 0-7.5-7.5M21 12l-7.5 7.5" />
    </svg>
  ),
  calendar: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  ),
  user: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  ),
};

function EditArticle({ session, article }) {
  const isNews = article.type === "cinemaNews";
  const publicPath = isNews ? `/news/${article.id}` : `/articles/${article.id}`;
  const label = isNews ? "خبر" : "مقاله";

  return (
    <>
      <Head>
        <title>{`ویرایش ${label}: ${article.title} | اسکای مووی`}</title>
      </Head>

      <AdminLayout session={session} active="articles">
        {/* ---------- مسیر راهنما (Breadcrumb) ---------- */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link href="/admin" className="hover:text-white transition-colors">
            داشبورد
          </Link>
          <span className="text-zinc-700">/</span>
          <Link
            href="/admin/articles"
            className="hover:text-white transition-colors"
          >
            مدیریت مقالات
          </Link>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300">ویرایش</span>
        </nav>

        {/* ---------- سربرگ ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-full">
                {Icon.edit}
                ویرایش {label}
              </span>
              <span className="text-[11px] text-zinc-600 font-mono tabular-nums">
                #{article.id}
              </span>
              {isNews ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border text-amber-400 bg-amber-500/10 border-amber-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  خبر سینما
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border text-zinc-300 bg-gray-800 border-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                  مقاله
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-zinc-500">
              {article.Author && (
                <span className="inline-flex items-center gap-1.5">
                  {Icon.user}
                  {article.Author}
                </span>
              )}
              {article.Date && (
                <span className="inline-flex items-center gap-1.5">
                  {Icon.calendar}
                  {article.Date}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={publicPath}
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 transition-colors"
            >
              {Icon.external}
              <span className="hidden sm:inline">مشاهده در سایت</span>
            </Link>
            <Link
              href="/admin/articles"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 transition-colors"
            >
              {Icon.back}
              <span>بازگشت به لیست</span>
            </Link>
          </div>
        </div>

        {/* ---------- فرم ویرایش ---------- */}
        <ArticleForm initialData={article} articleId={article.id} />
      </AdminLayout>
    </>
  );
}

export const getServerSideProps = withAdmin(async (context) => {
  const id = Number(context.params.id);
  if (Number.isNaN(id)) return { notFound: true };

  await dbConnect();
  const doc = await Article.findOne({ id }).lean();
  if (!doc) return { notFound: true };

  return { props: { article: cleanOne(doc) } };
});

export default EditArticle;