import Link from "next/link";
import Head from "next/head";

export default function AboutUs() {
  return (
    <>

      <Head>
        <title>اسکای مووی | درباره ما</title>
        <meta name="description" content="skymovie" />
      </Head>

      <div className="mt-5 w-[85%] sm:w-[92%] lg:w-[90%] mx-auto">
        <div>
          {/* title */}
          <div className="text-xl sm:text-2xl">
            <p>
              درباره تیم <span className="text-sky-400">اسکای مووی</span>
            </p>

            <div className="w-20 h-0.5 bg-sky-400 mt-4"></div>
          </div>

          <div className="mt-5 flex flex-col lg:flex-row justify-between gap-5 w-full">
            {/* right about */}
            <div className="w-full lg:w-[59%] space-y-5">
              <div className="bg-gray-900 p-4 sm:p-5 rounded-2xl">
                {/* name section */}
                <div>
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-right">
                    <img
                      className="rounded-full shrink-0"
                      width={100}
                      height={100}
                      src="/img/user.png"
                      alt=""
                    />

                    <div>
                      <p className="text-xl sm:text-2xl">حسین سوگلی</p>

                      <p className="text-base sm:text-xl text-gray-300">
                        بنیان گذار و توسعه دهنده فرانت اند
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-0.5 bg-gray-800 mx-auto mt-5"></div>

                  <div className="mt-5">
                    <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                      چند سالی هست به عنوان برنامه‌نویس فرانت‌اند کار می‌کنم و
                      عشق به فیلم و سریال باعث شد دست به کار شوم و این سایت را
                      تأسیس کنم. تمام چیزی که می‌بینید از دکمه دانلود گرفته تا
                      صفحه جزئیات فیلم، توسط خودم کدزنی و طراحی شده. اینجا نتیجه
                      ترکیب تخصص من در کدنویسی و علاقه‌ام به سینماست.
                    </p>
                  </div>
                </div>
              </div>

              {/* Social media */}
              <div className="bg-gray-900 p-4 sm:p-5 rounded-2xl">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-right">
                    <div className="text-xl sm:text-2xl leading-relaxed">
                      <p>
                        دنبال کردن من در
                        <br />
                        شبکه های اجتماعی
                      </p>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6 mx-auto md:mx-0 mt-2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                      />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-5">
                    {/* insta */}
                    <Link href={"#"}>
                      <img
                        className="rounded-2xl w-20 h-20 sm:w-[110px] sm:h-[110px]"
                        src="/img/instagram-Icon.png"
                        alt=""
                      />
                    </Link>

                    {/* tel */}
                    <Link href={"#"}>
                      <img
                        className="rounded-2xl w-20 h-20 sm:w-[110px] sm:h-[110px]"
                        src="/img/telgram-Icon.png"
                        alt=""
                      />
                    </Link>

                    {/* github */}
                    <Link href={"#"}>
                      <img
                        className="rounded-2xl w-20 h-20 sm:w-[110px] sm:h-[110px]"
                        src="/img/github-Icon.png"
                        alt=""
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* left about */}
            <div className="w-full lg:w-[39%]">
              <div className="bg-gray-900 p-4 sm:p-5 rounded-2xl">
                <div>
                  <p className="text-xl sm:text-2xl">هدف ما</p>

                  <div className="w-full h-0.5 bg-gray-800 mx-auto my-5"></div>

                  <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                    هدف ما ارائه ساده‌ترین و امن‌ترین امکان دانلود فیلم و سریال
                    است. بدون تبلیغات مزاحم و با احترام به وقت شما، هر آنچه نیاز
                    دارید در یک کلیک در دسترس‌تان خواهد بود.
                  </p>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                <div className="bg-gray-900 p-5 rounded-2xl">
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-3xl sm:text-3xl text-amber-300">250+</p>
                    <p className="text-base sm:text-xl">فیلم و سریال جدید</p>
                  </div>
                </div>

                <div className="bg-gray-900 p-5 rounded-2xl">
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-3xl sm:text-3xl text-amber-300">150k+</p>
                    <p className="text-base sm:text-xl">کاربر فعال ماهانه</p>
                  </div>
                </div>

                <div className="bg-gray-900 p-5 rounded-2xl">
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-3xl sm:text-3xl text-amber-300">50k+</p>
                    <p className="text-base sm:text-xl">کاربر ویژه</p>
                  </div>
                </div>

                <div className="bg-gray-900 p-5 rounded-2xl">
                  <div className="flex flex-col items-center justify-center space-y-2 text-center">
                    <p className="text-3xl sm:text-3xl text-amber-300">
                      50MB/s
                    </p>
                    <p className="text-base sm:text-xl">سرعت دانلود</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
