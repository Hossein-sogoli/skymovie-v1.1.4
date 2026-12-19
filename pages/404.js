import React from "react";
import Link from "next/link";
import Head from "next/head";

function notFound() {
  return (
    <>

      <Head>
        <title>صفحه مورد نظر یافت نشد</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="w-[90%] mx-auto mt-22 mb-22">
        <div className="flex justify-center p-5 rounded-xl">
          <div className="flex flex-wrap items-center justify-center gap-x-7">
            <div className="">
              <span className="text-[50px]">
                صفحه ای که میخواستی رو نتونستیم پیدا کنیم :(
              </span>
            </div>
            <div className="backToHomePage mt-10">
              <Link
                className="flex text-2xl bg-gray-800 w-fit p-4 rounded-xl"
                href="/"
              >
                <span>بازگشت به صفحه اصلی</span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-8 mr-1 transition-transform duration-300 rotate-90"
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
      </div>
    </>
  );
}

export default notFound;
