"use client";

import React, { useState } from "react";
import Link from "next/link";
import Head from "next/head";

// --- تنظیمات الگوریتم هوشمند ---
const calculateSmartScore = (movie, answers) => {
  let score = 0;

  if (movie.mood && movie.mood.includes(answers.mood)) {
    score += 50;
  }

  if (answers.company === "family") {
    if (movie.mood?.includes("شاد") || movie.genreOne === "خانوادگی")
      score += 30;
  } else if (answers.company === "partner") {
    if (movie.mood?.includes("عاشقانه") || movie.mood?.includes("عمیق"))
      score += 30;
  } else if (answers.company === "solo") {
    if (movie.mood?.includes("عمیق")) score += 25;
  }

  const imdbScore = parseFloat(movie.score) || 0;
  score += imdbScore * 2;

  return score;
};

const isSafeForUser = (movie, answers) => {
  const age = answers.age;
  const rating = movie.ageRating;

  if (age === "under12") {
    return rating === "+8" || rating === "بدون رده‌بندی";
  }
  if (age === "12to18") {
    return rating !== "+16";
  }
  return true;
};

export default function Recommended({ movies = [] }) {
  const [view, setView] = useState("intro"); // intro, wizard, results
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ company: "", mood: "", age: "" });
  const [results, setResults] = useState([]);

  const stepsContent = [
    {
      id: "company",
      question: "با کی می‌خوای فیلم ببینی؟",
      options: [
        { label: "خودم تنها", value: "solo" },
        { label: "با پارتنرم", value: "partner" },
        { label: "با دوستام", value: "friends" },
        { label: "با خانواده", value: "family" },
      ],
    },
    {
      id: "mood",
      question: "الان چه حس و حالی رو می‌پسندی؟",
      options: [
        { label: "پرهیجان و اکشن", value: "هیجان انگیز" },
        { label: "شاد و خنده‌دار", value: "شاد" },
        { label: "غمگین و عاطفی", value: "غمگین" },
        { label: "آرام و عمیق", value: "عمیق" },
      ],
    },
    {
      id: "age",
      question: "محدوده سنی شما چقدر است؟",
      options: [
        { label: "زیر ۱۲ سال", value: "under12" },
        { label: "۱۲ تا ۱۸ سال", value: "12to18" },
        { label: "بالای ۱۸ سال", value: "above18" },
      ],
    },
  ];

  const startRecommendation = () => {
    setView("wizard");
    setStep(1);
  };

  const nextStep = (value, currentStepId) => {
    const newAnswers = { ...answers, [currentStepId]: value };
    setAnswers(newAnswers);

    if (currentStepId === stepsContent[stepsContent.length - 1].id) {
      generateFinalResults(newAnswers);
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const generateFinalResults = (finalAnswers) => {
    const scoredMovies = movies // 🎯 از پراپ
      .filter((m) => isSafeForUser(m, finalAnswers))
      .map((m) => ({
        ...m,
        matchScore: calculateSmartScore(m, finalAnswers),
      }))
      .filter((m) => m.matchScore > 20)
      .sort((a, b) => b.matchScore - a.matchScore);

    setResults(scoredMovies);
    setView("results");
  };

  const resetAll = () => {
    setView("intro");
    setStep(1);
    setAnswers({ company: "", mood: "", age: "" });
    setResults([]);
  };

  return (
    <>
      <Head>
        <title>اسکای مووی | فیلم و سریال پیشنهادی </title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="max-lg:min-h-screen lg:h-fit text-white flex lg:mt-12 justify-center max-lg:items-center p-4 overflow-hidden">
        {/* --- ۱. اینترو --- */}
        {view === "intro" && (
          <div className="text-center max-w-2xl animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              سینمایِ تو، با حسِ تو
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
              خسته شدی از اینکه ساعت‌ها دنبال فیلم می‌گردی؟ ما اینجا هستیم تا با
              تحلیل دقیق مود و شرایط شما، بهترین پیشنهادهای سینمایی رو برات پیدا
              کنیم.
            </p>
            <button
              onClick={startRecommendation}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full text-xl transition-all transform cursor-pointer"
            >
              بزن بریم !
            </button>
          </div>
        )}

        {/* --- ۲. ویزارد --- */}
        {view === "wizard" && (
          <div className="w-full max-w-xl bg-gray-900/50 p-8 rounded-3xl border border-gray-800 backdrop-blur-md animate-fadeIn">
            <div className="w-full h-1 bg-gray-800 rounded-full mb-8">
              <div
                className="h-full bg-amber-500 transition-all duration-500"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>

            <div className="mb-8">
              <span className="text-amber-500 text-sm">مرحله {step} از ۳</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2">
                {stepsContent[step - 1].question}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {stepsContent[step - 1].options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => nextStep(opt.value, stepsContent[step - 1].id)}
                  className="w-full text-right p-4 rounded-xl bg-gray-800/50 border border-gray-700 hover:border-amber-500 hover:bg-amber-500/10 transition-all duration-200 group flex justify-between items-center cursor-pointer"
                >
                  <span>{opt.label}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    ←
                  </span>
                </button>
              ))}
            </div>

            {step > 1 && (
              <button
                onClick={(prevStr) => prevStep()}
                className="mt-8 text-gray-500 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>← بازگشت به مرحله قبل</span>
              </button>
            )}
          </div>
        )}

        {/* --- ۳. نتایج --- */}
        {view === "results" && (
          <div className="w-full max-w-7xl mx-auto px-4 animate-fadeIn">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-5 text-white">
                پیشنهادهای ویژه برای شما{" "}
              </h2>
              <p className="text-gray-400 text-sm md:text-base">
                با توجه به حال و هوای شما، این فیلم‌ها بیشترین تطابق را دارند:
              </p>
            </div>

            {results.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                  {results.map((movie) => (
                    <Link
                      href={`/movies/${movie.id}`}
                      key={movie.id}
                      className="group relative cursor-pointer rounded-2xl overflow-hidden border border-gray-800 shadow-lg transition-all duration-300 hover:border-amber-500/50 hover:shadow-amber-500/10 hover:-translate-y-1"
                    >
                      <div className="relative aspect-[2/3] overflow-hidden">
                        <img
                          src={movie.img}
                          alt={movie.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded-md text-xs font-bold text-amber-400 z-10 flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3 h-3"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {movie.score}
                        </div>

                        <div className="absolute top-2 left-2 bg-amber-500 text-black px-2 py-1 rounded-md text-xs font-black z-10 shadow-lg">
                          {Math.round(movie.matchScore)}٪ تطابق
                        </div>
                      </div>

                      <div className="p-3 text-center">
                        <h3 className="text-sm md:text-base text-gray-100 truncate group-hover:text-amber-400 transition-colors">
                          {movie.title}
                        </h3>
                        <p className="text-gray-500 text-xs mt-1 truncate">
                          {movie.category || movie.genreOne || "سینمایی"}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="flex justify-center mt-12 mb-8">
                  <button
                    onClick={resetAll}
                    className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-2 text-lg shadow-lg hover:shadow-amber-500/20"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
                      />
                    </svg>
                    فیلمی پیدا نکردی؟ دوباره تلاش کن
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center i py-20 bg-gray-900/30 rounded-3xl border border-gray-800">
                <span className="text-6xl mb-4 block">:(</span>
                <p className="text-2xl text-gray-300 font-bold">
                  متأسفانه فیلمی با این مشخصات پیدا نکردیم!
                </p>
                <p className="text-gray-500 mt-2">
                  شاید بخواهید گزینه‌های دیگری را امتحان کنید.
                </p>
                <button
                  onClick={resetAll}
                  className=" mt-6 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition-colors cursor-pointer"
                >
                  تلاش مجدد
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}