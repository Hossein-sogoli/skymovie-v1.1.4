// components/Pagination.jsx
"use client";
import React from "react";

// ما سه چیز از بیرون به این کامپوننت می‌دهیم:
// 1. currentPage: صفحه فعلی چیست؟
// 2. totalPages: کلاً چند صفحه داریم؟
// 3. onPageChange: وقتی کاربر کلیک کرد، چه اتفاقی بیفتد؟
function Pagination({ currentPage, totalPages, onPageChange }) {
  
  if (totalPages <= 1) return null; // اگر فقط یک صفحه بود، اصلاً چیزی نشان نده

  return (
    <div className="flex justify-center items-center gap-2 mt-12 mb-12">
      {/* دکمه قبلی */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:hover:bg-zinc-800 transition-all duration-300"
      >
        <span>&lt;</span>
      </button>

      {/* شماره صفحات */}
      {[...Array(totalPages)].map((_, index) => {
        const pageNumber = index + 1;
        return (
          <button
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            className={`cursor-pointer w-10 h-10 rounded-lg font-medium transition-all duration-300 ${
              currentPage === pageNumber
                ? "bg-amber-300 text-black"
                : "border-white border-2 text-white hover:bg-zinc-800"
            }`}
          >
            {pageNumber}
          </button>
        );
      })}

      {/* دکمه بعدی */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="cursor-pointer w-10 h-10 flex items-center justify-center rounded-lg border-white border-2 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:hover:bg-zinc-800 transition-all duration-300"
      >
        <span>&gt;</span>
      </button>
    </div>
  );
}

export default Pagination;
