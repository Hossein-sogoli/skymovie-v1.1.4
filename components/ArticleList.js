"use client";

import React, { useState, useRef } from "react";
import Article from "@/components/Article";
import Pagination from "@/components/Pagination";

export default function ArticleList({ articles, emptyMessage = "مقاله‌ای یافت نشد!" }) {
  const [currentPage, setCurrentPage] = useState(1);
  const listStartRef = useRef(null);

  const articlesPerPage = 10;
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  
  // برش دادن دیتا برای صفحه فعلی
  const currentArticles = articles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    if (listStartRef.current) {
      listStartRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // اگر دیتایی وجود نداشت
  if (!articles || articles.length === 0) {
    return (
      <div className="text-center text-gray-400 text-xl my-10">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div ref={listStartRef}>
      {currentArticles.map((item) => (
        <Article
          key={item.id}
          id={item.id}
          title={item.title}
          img={item.img}
          Author={item.Author}
          Date={item.Date}
        />
      ))}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}