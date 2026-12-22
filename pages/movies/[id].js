import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import NewMovie from "@/components/New-movie";
import DownloadTutorialModal from "@/components/DownloadTutorialModal";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import Favorite from "@/models/Favorite";
import { clean, cleanOne } from "@/lib/clean";

function MoviePage({ movie, favorites = [] }) {
  const [showTutorial, setShowTutorial] = useState(false);

  return (
    <>
      <Head>
        <title>دانلود فیلم {movie.title}</title>
        <meta name="description" content="skymovie" />
      </Head>

      {/* نسخه موبایل - بازطراحی‌شده */}
      <div className="block md:hidden">
        <div className="px-4 py-5 mt-4">
          {/* پوستر */}
          <div className="flex justify-center mb-5">
            <div className="w-[64%] max-w-[250px] aspect-[2/3] relative rounded-xl overflow-hidden border border-gray-800 shadow-xl">
              <Image
                src={movie.img}
                alt="poster"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* عنوان */}
          <div className="mb-3 px-2 text-center">
            <h1 className="text-xl leading-snug">
              {movie.genreOne ? "دانلود فیلم " : ""}
              {movie.title}
            </h1>
          </div>

          {/* کشور و زمان */}
          {(movie.country || movie.time) && (
            <div className="flex justify-center items-center gap-2.5 mb-4 text-[13px] text-gray-400">
              {movie.country && <span>محصول {movie.country}</span>}
              {movie.country && movie.time && (
                <span className="w-4 h-0.5 bg-gray-600" />
              )}
              {movie.time && (
                <span className="tabular-nums">{movie.time} دقیقه</span>
              )}
            </div>
          )}

          {/* ژانرها و امتیاز */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {movie.genreOne && (
                <div className="px-2.5 py-1 text-xs rounded-lg border border-gray-700 bg-gray-900 text-gray-300">
                  {movie.genreOne}
                </div>
              )}
              {movie.genreTwo && (
                <div className="px-2.5 py-1 text-xs rounded-lg border border-gray-700 bg-gray-900 text-gray-300">
                  {movie.genreTwo}
                </div>
              )}
              {movie.genre && (
                <div className="px-2.5 py-1 text-xs rounded-lg border border-gray-700 bg-gray-900 text-gray-300">
                  {movie.genre}
                </div>
              )}
            </div>
            {movie.score && (
              <div className="shrink-0 tabular-nums">
                <span className="text-amber-400 text-xl">
                  {movie.score}
                </span>
                <span className="text-gray-500 text-xs">/10</span>
              </div>
            )}
          </div>

          {/* خلاصه داستان */}
          {movie.summary && (
            <div className="mb-6 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-800">
                <p className="text-sm text-gray-100">
                  خلاصه داستان
                </p>
              </div>
              <div className="p-4">
                <p className="text-sm leading-7 text-gray-300">
                  {movie.summary}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4 mb-6">
            {/* دانلود / پخش */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5 text-gray-300"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                <span className="text-sm font-bold text-gray-100">
                  دانلود / پخش فیلم
                </span>
              </div>
              <div className="p-4 space-y-2.5">
                <Link
                  href={""}
                  className="flex items-center justify-between gap-2 h-12 px-3.5 rounded-xl bg-white hover:bg-white/80 text-black text-sm font-bold transition-colors"
                >
                  <span className="truncate">{movie.title}</span>
                  <span className="shrink-0 text-[11px] font-semibold bg-black/10 px-2 py-1 rounded-md">
                    کیفیت 1080
                  </span>
                </Link>
                <Link
                  href={""}
                  className="flex items-center justify-between gap-2 h-12 px-3.5 rounded-xl bg-white hover:bg-white/80 text-black text-sm font-bold transition-colors"
                >
                  <span className="truncate">{movie.title}</span>
                  <span className="shrink-0 text-[11px] font-semibold bg-black/10 px-2 py-1 rounded-md">
                    کیفیت 720
                  </span>
                </Link>
              </div>
            </div>

            {/* راهنما */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5 text-gray-300"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                  />
                </svg>
                <span className="text-sm text-gray-100">
                  مشکلی پیش اومده؟
                </span>
              </div>
              <div className="p-4">
                <button
                  type="button"
                  onClick={() => setShowTutorial(true)}
                  className="flex items-center justify-center h-12 px-3 rounded-xl bg-gray-800 hover:bg-gray-700 active:bg-gray-900 border border-gray-700 text-sm font-medium text-gray-100 transition-colors cursor-pointer w-full"
                >
                  آموزش دانلود فیلم
                </button>
              </div>
            </div>
          </div>

          {/* فیلم‌های پیشنهادی */}
          <div>
            <h3 className="text-base mb-3">فیلم های پیشنهادی</h3>
            <div className="overflow-x-auto overflow-y-hidden pb-2 -mx-4 px-4">
              <div className="flex gap-3 min-w-max">
                {favorites.map((movieF) => (
                  <div key={movieF.id} className="w-[140px] flex-shrink-0">
                    <NewMovie {...movieF} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* نسخه دسکتاپ */}
      <div className="hidden md:block">
        <div className="w-[90%] mx-auto mt-26">
          <div>
            <div className="flex flex-col md:flex-row justify-between">
              <div className="h-[520px] ml-10 mb-5 md:mb-0">
                <div className="h-full aspect-[2/3] relative flex-shrink-0">
                  <Image
                    src={movie.img}
                    alt="poster"
                    fill
                    className="rounded-xl object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-y-5 w-full md:w-[70%]">
                <div className="text-4xl">
                  <h1>
                    {movie.genreOne ? "دانلود فیلم " : ""}
                    {movie.title}
                  </h1>
                </div>
                <div className="flex items-center text-xl gap-x-4 text-gray-500">
                  {movie.country && (
                    <>
                      <div>
                        <span>محصول کشور {movie.country}</span>
                      </div>
                      <div className="w-12 h-0.5 bg-gray-500"></div>
                    </>
                  )}
                  {movie.time && (
                    <div>
                      <span>{movie.time} دقیقه</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-x-5 text-lg">
                    {movie.genreOne && (
                      <div className="px-4 py-1 border rounded-xl">
                        {movie.genreOne}
                      </div>
                    )}
                    {movie.genreTwo && (
                      <div className="px-4 py-1 border rounded-xl">
                        {movie.genreTwo}
                      </div>
                    )}
                    {movie.genre && (
                      <div className="px-4 py-1 border rounded-xl">
                        {movie.genre}
                      </div>
                    )}
                  </div>
                  {movie.score && (
                    <div className="flex items-center">
                      <p className="text-amber-300 text-4xl">
                        {movie.score}
                        <span className="text-white text-2xl">/10</span>
                      </p>
                    </div>
                  )}
                </div>

                {movie.summary && (
                  <div className="mt-4 bg-gray-900 rounded-xl">
                    <div className="p-4 border-2 border-gray-600 rounded-t-xl text-xl text-center">
                      <p>خلاصه داستان</p>
                    </div>
                    <div className="border-gray-600 border-b-2 border-r-2 border-l-2 p-4 rounded-b-xl">
                      <p className="text-xl leading-relaxed text-gray-300">
                        {movie.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-26">
            <div className="flex w-full justify-around">
              <div>
                <div className="text-xl flex items-center rounded-t-2xl border-t-4 border-white p-3 w-fit bg-gray-900">
                  <div>
                    <span>دانلود / پخش</span>
                  </div>
                  <div className="mr-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="py-10 px-5 w-[500px] text-center bg-gray-900 rounded-b-xl rounded-tl-xl">
                    <div className="p-3 text-xl mx-auto text-gray-950 bg-amber-300 rounded-xl">
                      <Link href={""}>{movie.title}</Link>
                    </div>
                    <div className="py-5 text-xl text-right">
                      <span>- کیفیت 1080</span>
                    </div>
                    <div className="p-3 text-xl mx-auto text-gray-950 bg-amber-300 rounded-xl">
                      <Link href={""}>{movie.title}</Link>
                    </div>
                    <div className="pt-5 text-xl text-right">
                      <span>- کیفیت 720</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-xl flex items-center rounded-t-2xl border-t-4 border-white p-3 w-fit bg-gray-900">
                  <div>
                    <span>مشکلی پیش اومده؟</span>
                  </div>
                  <div className="mr-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="py-10 w-[500px] text-center bg-gray-900 rounded-b-xl rounded-tl-xl">
                    <div className="p-3 text-xl w-[70%] mx-auto bg-gray-700 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setShowTutorial(true)}
                        className="block w-full text-center cursor-pointer"
                      >
                        آموزش دانلود فیلم
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="mt-10">
              <div>
                <span className="text-2xl">فیلم های پیشنهادی</span>
              </div>
              <div className="flex gap-x-7">
                {favorites.map((movieF) => (
                  <NewMovie key={movieF.id} {...movieF} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <DownloadTutorialModal
        open={showTutorial}
        onClose={() => setShowTutorial(false)}
      />
    </>
  );
}

export async function getServerSideProps({ params }) {
  const id = Number(params.id);
  if (Number.isNaN(id)) return { notFound: true };

  await dbConnect();

  const [movieFromNew, favoritesDocs] = await Promise.all([
    Movie.findOne({ id }).lean(),
    Favorite.find({}).sort({ id: 1 }).lean(),
  ]);

  let movieDoc = movieFromNew;
  if (!movieDoc) {
    movieDoc = await Favorite.findOne({ id }).lean();
  }
  if (!movieDoc) return { notFound: true };

  return {
    props: {
      movie: cleanOne(movieDoc),
      favorites: clean(favoritesDocs),
    },
  };
}

export default MoviePage;