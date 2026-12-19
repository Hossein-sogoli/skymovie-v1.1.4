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
    <div className="px-4 sm:px-6 lg:px-0 mb-4 sm:mb-20">
      {/* نسخه موبایل */}
      <div className="block sm:hidden">
        <div className="relative bg-gradient-to-br from-gray-900/95 to-gray-950/95 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden shadow-xl">
          <Link href={`/movies/${id}`}>
            <div className="relative w-full h-56">
              <Image
                src={img}
                alt={title}
                fill
                className="object-cover"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md rounded-full px-3 py-1">
                <span className="text-amber-400 font-bold">{score}</span>
                <span className="text-gray-300 text-xs">/10</span>
              </div>
              <h3 className="absolute bottom-3 right-3 left-3 text-white text-xl font-bold line-clamp-2">
                {title}
              </h3>
            </div>
          </Link>

          <div className="p-4">
            <div className="flex justify-between text-gray-400 text-sm mb-3">
              <span>{country}</span>
              <span>{time} دقیقه</span>
            </div>
            
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs">{genreOne}</span>
              <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs">{genreTwo}</span>
            </div>
            
            <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
              {summary}
            </p>
            
            <Link href={`/movies/${id}`}>
              <button className="w-full bg-gray-950 rounded-xl py-3 text-white font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                <span>ادامه / دانلود</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* نسخه دسکتاپ (دست نخورده) */}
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