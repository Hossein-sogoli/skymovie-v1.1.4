// components/Pagination.jsx
"use client";
import React from "react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center mt-8 sm:mt-12 mb-8 sm:mb-12">
      {/* ---------- موبایل: prev + current/total + next ---------- */}
      <div className="flex sm:hidden items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="صفحه قبل"
          className="cursor-pointer w-11 h-11 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 active:bg-zinc-800 transition-all duration-300"
        >
          <span>&lt;</span>
        </button>

        <div className="min-w-[72px] px-4 h-11 flex items-center justify-center rounded-lg bg-white text-black font-bold text-sm tabular-nums">
          {currentPage} / {totalPages}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="صفحه بعد"
          className="cursor-pointer w-11 h-11 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 active:bg-zinc-800 transition-all duration-300"
        >
          <span>&gt;</span>
        </button>
      </div>

      {/* ---------- دسکتاپ: دقیقاً همان نسخه قبلی ---------- */}
      <div className="hidden sm:flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-all duration-300"
        >
          <span>&lt;</span>
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          return (
            <button
              key={pageNumber}
              onClick={() => onPageChange(pageNumber)}
              className={`cursor-pointer w-10 h-10 rounded-lg font-medium transition-all duration-300 ${
                currentPage === pageNumber
                  ? "bg-white text-black"
                  : "border-white border-2 text-white hover:bg-zinc-800"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-all duration-300"
        >
          <span>&gt;</span>
        </button>
      </div>
    </div>
  );
}

export default Pagination;