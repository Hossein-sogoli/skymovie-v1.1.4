import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import Chaneel from "@/components/Chaneel";
import NewMovie from "@/components/New-movie";
import dbConnect from "@/lib/mongodb";
import ArticleModel from "@/models/Article";
import Favorite from "@/models/Favorite";
import { clean, cleanOne } from "@/lib/clean";

function ArticlesPage({ article, favorites = [] }) {
  // State مربوط به ثبت رای کاربر (مقادیر ممکن: null, 'like', 'dislike')
  const [voteStatus, setVoteStatus] = useState(null);

  const handleVote = (type) => {
    // اگر کاربر دوباره روی همان گزینه کلیک کند، رای لغو می‌شود (Toggle)
    setVoteStatus((prev) => (prev === type ? null : type));
  };

  if (!article) {
    return (
      <div className="w-[90%] mx-auto mt-26 text-center md:w-[90%] lg:w-[90%]">
        <div className="flex flex-col justify-center items-center">
          <span className="text-2xl md:text-5xl">
            {" "}
            مقاله ای که میخواستی رو پیدا نکردیم :(
          </span>
          <div className="backToHomePage mt-10">
            <Link
              className="flex text-lg md:text-2xl bg-gray-800 w-fit p-3 md:p-4 rounded-xl items-center"
              href="/"
            >
              <span>بازگشت به صفحه اصلی</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6 md:size-8 mr-1 transition-transform duration-300 rotate-90"
              >
                <path
                  fillRule="evenodd"
                  d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{article.title}</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="w-[90%] mx-auto mt-10">
        <div>
          {/* info Article */}
          <div>
            {/* title */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                {article.title}
              </h1>
            </div>
            {/* Author */}
            <div className="flex gap-3 items-center mt-6">
              <Image
                className="rounded-full shrink-0"
                width={40}
                height={40}
                src="/img/user.png"
                alt=""
              />
              <p className="text-lg md:text-xl">{article.Author}</p>
            </div>
            {/* info */}
            <div className="flex flex-wrap items-center mt-7 text-sm md:text-base text-gray-300 gap-y-2">
              <p>اسکای مووی</p>
              {/* خط جداکننده فقط در دسکتاپ نمایش داده می‌شود */}
              <div className="w-2 h-0.5 bg-gray-600 mx-3 hidden sm:block"></div>
              <p className="mx-5 lg:mx-0">معرفی و نقد فیلم</p>
              <div className="w-2 h-0.5 bg-gray-600 mx-3 hidden sm:block"></div>
              <p className="mx-5 lg:mx-0">{article.Date}</p>
              <div className="w-2 h-0.5 bg-gray-600 mx-3 hidden sm:block"></div>
              <p className="mx-5 lg:mx-0">{article.readingTime}</p>
            </div>
          </div>

          {/* Article Img & Text */}
          <div className="flex flex-col lg:flex-row w-full mt-10 gap-y-10 lg:gap-y-0">
            {/* Main Content Area */}
            <div className="w-full lg:w-[73%]">
              {/* Article Img */}
              <div>
                <Image
                  className="rounded-lg w-full h-auto"
                  width={819}
                  height={819}
                  src={article.img}
                  alt=""
                />
              </div>
              {/* Article Text */}
              <div className="mt-8 flex flex-col gap-6">
                {article.content.map((block, index) => {
                  // if text
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={index}
                        className="max-w-none text-base md:text-xl leading-8 md:leading-9 text-justify text-gray-200 break-words"
                      >
                        {block.text}
                      </p>
                    );
                  }

                  // if img
                  if (block.type === "image") {
                    return (
                      <figure key={index} className="my-6">
                        <img
                          src={block.src}
                          alt={block.alt || "عکس مقاله"}
                          className="w-full rounded-xl shadow-md h-auto"
                          loading="lazy"
                        />
                        {block.caption && (
                          <figcaption className="text-center text-sm text-gray-400 mt-3">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }

                  return null;
                })}
              </div>

              {/* Vote & Share */}
              <div className="mt-14 flex flex-col md:flex-row gap-4 md:gap-8">
                {/* Vote Box */}
                <div className="p-4 w-full md:w-[50%] border border-gray-600 rounded-2xl">
                  <div className="flex items-center gap-3 md:gap-4 text-sm md:text-xl justify-center flex-wrap">
                    <p>از این مقاله راضی بودی؟</p>

                    {/* Like */}
                    <div
                      className="flex items-center gap-2 cursor-pointer transition-all duration-200"
                      onClick={() => handleVote("like")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 24 24"
                        fill={voteStatus === "like" ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`${
                          voteStatus === "like" ? "text-white" : "text-white"
                        } md:w-[25px] md:h-[25px]`}
                      >
                        <path d="M7 10v12" />
                        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                      </svg>
                      <p className={voteStatus === "like" ? "text-white" : ""}>
                        آره
                      </p>
                    </div>

                    {/* Diss Like */}
                    <div
                      className="flex items-center gap-2 cursor-pointer transition-all duration-200"
                      onClick={() => handleVote("dislike")}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={20}
                        height={20}
                        viewBox="0 0 24 24"
                        fill={
                          voteStatus === "dislike" ? "currentColor" : "none"
                        }
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`${
                          voteStatus === "dislike"
                            ? "text-white-400"
                            : "text-white"
                        } md:w-[25px] md:h-[25px]`}
                      >
                        <path d="M17 14V2" />
                        <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
                      </svg>
                      <p
                        className={
                          voteStatus === "dislike" ? "text-white-400" : ""
                        }
                      >
                        نه
                      </p>
                    </div>
                  </div>
                </div>

                {/* Share Box */}
                <div className="p-4 w-full md:w-[50%] border border-gray-600 rounded-2xl">
                  <div className="flex items-center gap-3 md:gap-4 text-sm md:text-xl justify-center">
                    <p>اشتراک گذاری این مقاله</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={20}
                      height={20}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="md:w-[25px] md:h-[25px]"
                    >
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Chaneel Sidebar */}
            <div className="w-full lg:w-[27%]">
              <Chaneel />
            </div>
          </div>
        </div>

        {/* New Film */}
        <div className="hidden lg:block">
          <div className="mt-12">
            <div>
              <span className="text-xl md:text-2xl">فیلم های پیشنهادی</span>
            </div>
            <div className="flex flex-wrap md:flex-nowrap gap-4 md:gap-x-7 mt-6">
              {favorites.map((movieF) => {
                return <NewMovie key={movieF.id} {...movieF} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const id = Number(params.id);
  if (Number.isNaN(id)) return { props: { article: null, favorites: [] } };

  await dbConnect();

  const [articleDoc, favoritesDocs] = await Promise.all([
    ArticleModel.findOne({ id }).lean(),
    Favorite.find({}).sort({ id: 1 }).lean(),
  ]);

  return {
    props: {
      article: cleanOne(articleDoc),
      favorites: clean(favoritesDocs),
    },
  };
}
export default ArticlesPage;
