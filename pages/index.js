"use client";
import React, { useState, useEffect, useRef } from "react";
import FavoriteMovie from "@/components/Favorite-movie";
import Movie from "@/components/Movie";
import Chaneel from "@/components/Chaneel";
import Pagination from "@/components/Pagination";
import Head from "next/head";
import dbConnect from "@/lib/mongodb";
import MovieModel from "@/models/Movie";
import Favorite from "@/models/Favorite";
import { clean } from "@/lib/clean";

function Index({ newMovies = [], favorites = [] }) {
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);

  const listStartRef = useRef(null);

  const scrollToListStart = () => {
    if (listStartRef.current) {
      listStartRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    setMovies(newMovies.slice(0, 10));
    setPage(1);
  }, [newMovies]);

  // 2. اصلاح تابع برای هماهنگی با کامپوننت جدید
  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);

    const endIndex = pageNumber * 10;
    const startIndex = endIndex - 10;

    const pageinateMovies = newMovies.slice(startIndex, endIndex);
    setMovies(pageinateMovies);

    scrollToListStart();
  };

  const totalPages = Math.ceil(newMovies.length / 10);

  return (
    <>
      <Head>
        <title>اسکای مووی | مرجع دانلود فیلم و سریال خارجی</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="w-[90%] mx-auto mt-5">
        {/* Favorite Section*/}
        <div className="mt-7 sm:px-0">
          <div className="mb-4">
            <span className="text-xl sm:text-2xl">محبوب ترین فیلم ها</span>
          </div>
          <div className="w-12 sm:w-20 h-0.5 bg-amber-300"></div>
          <div className="grid grid-cols-2 px-0 sm:px-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {favorites.map((movieF) => (
              <FavoriteMovie key={movieF.id} {...movieF} />
            ))}
          </div>
        </div>

        {/* New Movie */}
        <div className="mt-10 sm:mt-20 container mx-auto px-0 sm:px-4 lg:px-0">
          <div
            ref={listStartRef}
            className="scroll-mt-16 sm:scroll-mt-20 lg:scroll-mt-0 text-xl sm:text-2xl lg:text-2xl my-6 sm:my-8 lg:my-12"
          >
            <p className="mb-4">
              جدیدترین فیلم های{" "}
              <span className="text-amber-300">اسکای مووی</span>
            </p>
            <div className="w-12 sm:w-20 h-0.5 bg-amber-300"></div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <div className="w-full lg:w-[70%] xl:w-[75%]">
              {movies.map((movieN) => (
                <Movie key={movieN.id} {...movieN} />
              ))}
            </div>

            <div className="hidden lg:block lg:w-[30%] xl:w-[25%]">
              <Chaneel />
            </div>
          </div>
        </div>

        {/* 3. جایگزینی شمارنده قدیمی با کامپوننت حرفه‌ای جدید */}
        {totalPages > 1 && (
          <div className="mt-10">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </>
  );
}

export async function getServerSideProps() {
  await dbConnect();

  const [moviesDocs, favoritesDocs] = await Promise.all([
    MovieModel.find({}).sort({ id: 1 }).lean(),
    Favorite.find({}).sort({ id: 1 }).lean(),
  ]);

  return {
    props: {
      newMovies: clean(moviesDocs),
      favorites: clean(favoritesDocs),
    },
  };
}

export default Index;