import React, { useState, useRef } from "react";
import Article from "@/components/Article";
import Chaneel from "@/components/Chaneel";
import Pagination from "@/components/Pagination";
import dbConnect from "@/lib/mongodb";
import ArticleModel from "@/models/Article";
import { clean } from "@/lib/clean";

function ArticlesPage({ articles }) {
  const [currentPage, setCurrentPage] = useState(1);
  const listStartRef = useRef(null);

  const perPage = 10;
  const last = currentPage * perPage;
  const first = last - perPage;
  const current = articles.slice(first, last);
  const totalPages = Math.ceil(articles.length / perPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    listStartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-[91%] justify-end mx-auto mt-12">
      <div className="text-2xl my-12">
        <p>
          <span className="text-white">مقالات </span>
          <span className="text-amber-300">اسکای مووی</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-[73%]" ref={listStartRef}>
          {current.map((item) => (
            <Article key={item.id} {...item} />
          ))}
        </div>
        <div className="w-full lg:w-[27%]">
          <Chaneel />
        </div>
      </div>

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

export async function getServerSideProps() {
  await dbConnect();
  const docs = await ArticleModel.find({}).sort({ id: 1 }).lean();
  return { props: { articles: clean(docs) } };
}

export default ArticlesPage;