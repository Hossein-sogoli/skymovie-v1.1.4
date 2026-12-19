import React from "react";
import Link from "next/link";

function Article({ id, title, img, Author, Date, type }) {
  // تشخیص مسیر بر اساس نوع مقاله (خبر یا مقاله عادی)
  const basePath = type === "cinemaNews" ? "/news" : "/articles";

  return (
    <Link href={`${basePath}/${id}`}>
      <div
        id={id}
        className="w-full rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row-reverse gap-4 sm:gap-6 shadow-lg mb-6 border border-zinc-800/60 transition-all duration-300 hover:bg-[#0000005b] group cursor-pointer"
      >
        {/* ۱. بخش تصویر: در موبایل بالا قرار می‌گیرد و در دسکتاپ به سمت چپ می‌رود */}
        <div className="w-full sm:w-[220px] h-[190px] sm:h-[140px] shrink-0 overflow-hidden rounded-xl">
          {img && (
            <img
              src={img}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )}
        </div>

        {/* ۲. بخش متن و اطلاعات: در موبایل زیر عکس قرار می‌گیرد */}
        <div className="flex flex-col flex-1 justify-between py-1">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-100 leading-snug sm:leading-relaxed text-right transition-colors duration-200">
            {title}
          </h2>

          {/* اطلاعات نویسنده و تاریخ */}
          <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-400 mt-4 justify-start">
            <span className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-amber-300/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              {Author}
            </span>

            <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></span>

            <span className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-amber-300/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {Date}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default Article;