import React from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import NewMovie from "@/components/New-movie";
import dbConnect from "@/lib/mongodb";
import Movie from "@/models/Movie";
import Favorite from "@/models/Favorite";
import { clean, cleanOne } from "@/lib/clean";

function MoviePage({ movie, favorites = [] }) {
  return (
    <>
      <Head>
        <title>دانلود فیلم {movie.title}</title>
        <meta name="description" content="skymovie" />
      </Head>

      {/* نسخه موبایل - بدون تغییر */}
      <div className="block md:hidden">
        <div className="px-[8%] px-4 py-6 mt-16">
          <div className="flex justify-center mb-8">
            <div className="w-[70%] max-w-[280px] aspect-[2/3] relative">
              <Image
                src={movie.img}
                alt="poster"
                fill
                className="rounded-2xl object-cover shadow-2xl"
                priority
              />
            </div>
          </div>

          <div className="mb-4 text-center">
            <h1 className="text-2xl font-bold">
              {movie.genreOne ? "دانلود فیلم " : ""}
              {movie.title}
            </h1>
          </div>

          {(movie.country || movie.time) && (
            <div className="flex justify-center items-center gap-3 mb-6 text-sm text-gray-500">
              {movie.country && (
                <>
                  <span>محصول {movie.country}</span>
                  {movie.time && <div className="w-4 h-0.5 bg-gray-500"></div>}
                </>
              )}
              {movie.time && <span>{movie.time} دقیقه</span>}
            </div>
          )}

          <div className="flex justify-between items-center mb-6">
            <div className="flex flex-wrap gap-2">
              {movie.genreOne && (
                <div className="px-3 py-1 text-sm border rounded-xl">
                  {movie.genreOne}
                </div>
              )}
              {movie.genreTwo && (
                <div className="px-3 py-1 text-sm border rounded-xl">
                  {movie.genreTwo}
                </div>
              )}
              {movie.genre && (
                <div className="px-3 py-1 text-sm border rounded-xl">
                  {movie.genre}
                </div>
              )}
            </div>
            {movie.score && (
              <div className="text-amber-300">
                <span className="text-2xl font-bold">{movie.score}</span>
                <span className="text-sm">/10</span>
              </div>
            )}
          </div>

          {movie.summary && (
            <div className="mb-8 bg-gray-900/50 rounded-xl overflow-hidden">
              <div className="p-3 border-b border-gray-700 text-center font-bold">
                خلاصه داستان
              </div>
              <div className="p-4">
                <p className="text-sm leading-relaxed text-gray-300">
                  {movie.summary}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4 mb-8">
            <div className="bg-gray-900/30 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 p-3 border-r-4 border-amber-500 bg-gray-900/50 w-fit">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                <span className="text-sm font-medium">دانلود / پخش فیلم</span>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <Link
                    href={""}
                    className="block text-gray-950 w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-center p-3 rounded-lg font-medium transition-colors min-h-[48px]"
                  >
                    {movie.title}
                  </Link>
                  <p className="text-xs text-gray-500 mt-2 text-right">
                    کیفیت 1080
                  </p>
                </div>
                <div>
                  <Link
                    href={""}
                    className="block text-gray-950 w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-center p-3 rounded-lg font-medium transition-colors min-h-[48px]"
                  >
                    {movie.title}
                  </Link>
                  <p className="text-xs text-gray-500 mt-2 text-right">
                    کیفیت 720
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/30 rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 p-3 border-r-4 border-blue-500 bg-gray-900/50 w-fit">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                  />
                </svg>
                <span className="text-sm font-medium">مشکلی پیش اومده؟</span>
              </div>
              <div className="p-4">
                <Link
                  href={""}
                  className="block w-full bg-gray-700 hover:bg-gray-600 active:bg-gray-800 text-center p-3 rounded-lg font-medium transition-colors min-h-[48px]"
                >
                  آموزش دانلود فیلم
                </Link>
              </div>
            </div>
          </div>

          {/* فیلم‌های پیشنهادی */}
          <div>
            <h3 className="text-lg font-bold mb-4 pr-2">فیلم های پیشنهادی</h3>
            <div className="overflow-x-auto overflow-y-hidden pb-4 -mx-4 px-4">
              <div className="flex gap-4 min-w-max">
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
                      <Link href={""}>آموزش دانلود فیلم</Link>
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
