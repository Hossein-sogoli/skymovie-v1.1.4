import React from "react";
import Image from "next/image";
import Link from "next/link";

function Movie({
  summary,
  score,
  time,
  country,
  genreTwo,
  genreOne,
  img,
  title,
  id,
}) {
  return (
    <div className="px-0 sm:px-6 lg:px-0 mb-5 sm:mb-20">
      {/* نسخه موبایل — بازطراحی‌شده */}
      <div className="block sm:hidden">
        <Link href={`/movies/${id}`} className="block">
          <div className="bg-gray-900/70 rounded-xl border border-gray-800 overflow-hidden">
            {/* پوستر — عنصر اصلی، بدون متن روی آن */}
            <div className="relative w-full aspect-[2/3]">
              <Image
                src={img}
                alt={title}
                fill
                className="object-cover"
                priority={false}
              />
            </div>

            {/* اطلاعات — فقط چیزهای ضروری */}
            <div className="p-3">
              {/* ردیف اول: عنوان + امتیاز */}
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-white text-base leading-snug line-clamp-2 flex-1">
                  {title}
                </h3>
                <span className="shrink-0 text-amber-400 text-sm tabular-nums">
                  {score}
                  <span className="text-gray-500 text-xs">/10</span>
                </span>
              </div>

              {/* ردیف دوم: فقط ژانرها (حداکثر دو تا، به صورت متن ساده) */}
              {(genreOne || genreTwo) && (
                <p className="mt-1.5 text-xs text-gray-400">
                  {[genreOne, genreTwo].filter(Boolean).join(" · ")}
                </p>
              )}

              {/* ردیف سوم: یک خط خلاصه — فقط اگر وجود داشت */}
              {summary && (
                <p className="mt-2 text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {summary}
                </p>
              )}
            </div>
          </div>
        </Link>
      </div>

      {/* نسخه دسکتاپ — دست‌نخورده */}
      <div className="hidden sm:flex flex-col lg:flex-row gap-5 lg:gap-6">
        <Link href={`/movies/${id}`}>
          <div className="relative w-full lg:w-48 xl:w-56 h-72 sm:h-80 lg:h-64 xl:h-72 flex-shrink-0">
            <Image
              src={img}
              alt={title}
              fill
              className="rounded-xl object-cover"
              priority={false}
            />
          </div>
        </Link>

        <div className="flex flex-col flex-1">
          <Link href={`/movies/${id}`}>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0">
              <p className="text-2xl sm:text-2xl lg:text-2xl text-white">
                {title}
              </p>
              <p className="text-amber-300 text-2xl sm:text-3xl font-semibold">
                {score}
                <span className="text-gray-400 text-base sm:text-xl">/10</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base">
              <span>محصول کشور {country}</span>
              <span>مدت زمان {time} دقیقه</span>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4">
              <div className="px-3 sm:px-4 py-1.5 sm:py-1.5 bg-gray-950 rounded-xl text-sm sm:text-base border border-gray-700">
                {genreOne}
              </div>
              <div className="px-3 sm:px-4 py-1.5 sm:py-1.5 bg-gray-950 rounded-xl text-sm sm:text-base border border-gray-700">
                {genreTwo}
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-6 sm:leading-7 mt-4 sm:mt-5 line-clamp-4 lg:line-clamp-none">
              {summary}
            </p>
          </Link>

          <Link href={`/movies/${id}`}>
            <button className="w-full cursor-pointer sm:w-auto mt-5 sm:mt-6 px-32 py-3 text-amber-300 rounded-xl font-semibold bg-gray-900 shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group">
              <span>ادامه و دانلود</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Movie;