"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Movie from "@/components/Movie";
import Chaneel from "@/components/Chaneel";
import Pagination from "@/components/Pagination";
import Head from "next/head";
import dbConnect from "@/lib/mongodb";
import MovieModel from "@/models/Movie";
import { clean } from "@/lib/clean";

function Movies({ allMovies = [] }) {
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]); // فقط برای نمایش صفحه فعلی
  const [filteredData, setFilteredData] = useState([]);

  const router = useRouter();
  const { genre, category, sort } = router.query;

  const listStartRef = useRef(null);

  const scrollToListStart = () => {
    if (listStartRef.current) {
      listStartRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // اعمال فیلترها روی داده‌ای که از سرور آمده
  useEffect(() => {
    let data = allMovies || [];

    if (genre) {
      data = data.filter(
        (movie) =>
          movie.genre === genre ||
          movie.genreOne === genre ||
          movie.genreTwo === genre ||
          (Array.isArray(movie.genre) && movie.genre.includes(genre))
      );
    }

    if (category) {
      data = data.filter(
        (movie) =>
          movie.category === category ||
          (Array.isArray(movie.category) && movie.category.includes(category))
      );
    }

    if (sort === "score") {
      data = [...data].sort((a, b) => {
        const scoreA = parseFloat(a.score) || 0;
        const scoreB = parseFloat(b.score) || 0;
        return scoreB - scoreA;
      });
    }

    setFilteredData(data);
    setPage(1);
    setMovies(data.slice(0, 10));
  }, [genre, category, sort, allMovies]);

  const handlePageChange = (newPageNumber) => {
    setPage(newPageNumber);
    const endIndex = newPageNumber * 10;
    const startIndex = endIndex - 10;
    setMovies(filteredData.slice(startIndex, endIndex));
    scrollToListStart();
  };

  const totalPages = Math.ceil(filteredData.length / 10);

  const getTitlePrefix = () => {
    if (sort === "score") return "برترین فیلم و سریال های ";
    if (category === "سریال" || category === "مینی سریال")
      return genre ? `سریال های ${genre} ` : "سریال های ";
    if (category === "انیمیشن")
      return genre ? `انیمیشن های ${genre} ` : "انیمیشن های ";
    if (category === "سینمایی")
      return genre ? `فیلم های سینمایی ${genre} ` : "فیلم های سینمایی ";
    if (genre) return `فیلم های ${genre} `;
    return "فیلم های ";
  };

  return (
    <>
      <Head>
        <title>اسکای مووی | مرجع فیلم و سریال</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="w-[90%] mx-auto mt-5">
        <div>
          <div ref={listStartRef} className="text-2xl my-12">
            <p>
              {getTitlePrefix()}
              <span className="text-amber-300">اسکای مووی</span>
            </p>
          </div>

          {filteredData.length === 0 && (
            <div className="text-center text-gray-400 text-xl my-10">
              فیلمی با این فیلتر پیدا نشد!
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="w-full lg:w-[73%]">
              {movies.map((movieN) => (
                <Movie key={movieN.id} {...movieN} />
              ))}
            </div>
            <div className="hidden lg:block lg:w-[27%]">
              <Chaneel />
            </div>
          </div>
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  await dbConnect();
  const docs = await MovieModel.find({}).sort({ id: 1 }).lean();
  return { props: { allMovies: clean(docs) } };
}

export default Movies;