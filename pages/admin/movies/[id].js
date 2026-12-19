import Head from "next/head";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import MovieForm from "@/components/admin/MovieForm";
import { withAdmin } from "@/lib/withAdmin";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import { cleanOne } from "@/lib/clean";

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
  tag: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
  ),
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
    </svg>
  ),
};

function EditMovie({ session, movie }) {
  return (
    <>
      <Head>
        <title>{`ویرایش فیلم: ${movie.title} | اسکای مووی`}</title>
      </Head>

      <AdminLayout session={session} active="movies">
        {/* ---------- مسیر راهنما (Breadcrumb) ---------- */}
        <nav className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link
            href="/admin"
            className="hover:text-white transition-colors"
          >
            داشبورد
          </Link>
          <span className="text-zinc-700">/</span>
          <Link
            href="/admin/movies"
            className="hover:text-white transition-colors"
          >
            مدیریت فیلم‌ها
          </Link>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300">ویرایش</span>
        </nav>

        {/* ---------- سربرگ ---------- */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-full">
                {Icon.edit}
                ویرایش فیلم
              </span>
              <span className="text-[11px] text-zinc-600 font-mono tabular-nums">
                #{movie.id}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-zinc-500">
              {movie.category && (
                <span className="inline-flex items-center gap-1">
                  {Icon.tag}
                  {movie.category}
                </span>
              )}
              {movie.score && movie.score !== "*" && (
                <span className="inline-flex items-center gap-1 text-amber-400/90">
                  {Icon.star}
                  امتیاز {movie.score}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={`/movies/${movie.id}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 transition-colors"
            >
              {Icon.external}
              <span className="hidden sm:inline">مشاهده در سایت</span>
            </Link>
            <Link
              href="/admin/movies"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-700 text-sm text-zinc-200 transition-colors"
            >
              {Icon.back}
              <span>بازگشت به لیست</span>
            </Link>
          </div>
        </div>

        {/* ---------- فرم ویرایش ---------- */}
        <MovieForm initialData={movie} movieId={movie.id} />
      </AdminLayout>
    </>
  );
}

export const getServerSideProps = withAdmin(async (context) => {
  const id = Number(context.params.id);
  if (Number.isNaN(id)) return { notFound: true };

  await dbConnect();
  const doc = await Movie.findOne({ id }).lean();
  if (!doc) return { notFound: true };

  return { props: { movie: cleanOne(doc) } };
});

export default EditMovie;