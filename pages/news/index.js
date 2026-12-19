import React from "react";
import Chaneel from "@/components/Chaneel";
import ArticleList from "@/components/ArticleList";
import Head from "next/head";
import dbConnect from "@/lib/mongodb";
import ArticleModel from "@/models/Article";
import { clean } from "@/lib/clean";

function NewsPage({ newsArticles }) {
  return (
    <>
      <Head>
        <title>اسکای مووی | اخبار سینما</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="w-[91%] justify-end mx-auto mt-12">
        <div className="text-2xl my-12">
          <p>
            <span className="text-white">اخبار سینما </span>
            <span className="text-amber-300">اسکای مووی</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-[73%]">
            <ArticleList
              articles={newsArticles}
              emptyMessage="در حال حاضر خبر جدیدی در سینما ثبت نشده است!"
            />
          </div>

          <div className="w-full lg:w-[27%]">
            <Chaneel />
          </div>
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  await dbConnect();
  const docs = await ArticleModel.find({ type: "cinemaNews" })
    .sort({ id: 1 })
    .lean();
  return { props: { newsArticles: clean(docs) } };
}

export default NewsPage;
