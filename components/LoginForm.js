import { useState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("اطلاعات ورود:", { email, password, rememberMe });
  };

  return (
    <div
      className="w-full min-h-full flex items-center justify-center px-4 py-6 sm:py-8 relative z-10"
      dir="rtl"
    >
      <div className="w-full max-w-md rounded-2xl p-5 sm:p-8 space-y-6 sm:space-y-8 bg-black/40 backdrop-blur-md border border-gray-700 shadow-2xl md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
            به اسکای مووی خوش آمدید !
          </h2>
          <p className="mt-3 sm:mt-4 text-[13px] sm:text-sm text-gray-400 leading-relaxed">
            برای ورود به اسکای مووی اطلاعات خود را وارد کنید.
          </p>
        </div>

        <form className="mt-6 sm:mt-8 space-y-5 sm:space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-white mb-1"
            >
              آدرس ایمیل
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="appearance-none block w-full min-h-[48px] px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg shadow-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-colors text-base sm:text-sm text-white"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-white mb-1"
            >
              رمز عبور
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="appearance-none block w-full min-h-[48px] px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg shadow-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-colors text-base sm:text-sm text-white"
              placeholder="••••••••"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div className="flex items-center gap-x-2">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-5 w-5 accent-blue-500 cursor-pointer rounded border-gray-600 bg-gray-800"
              />
              <label
                htmlFor="remember-me"
                className="text-sm text-white cursor-pointer select-none"
              >
                مرا به خاطر بسپار
              </label>
            </div>
            <div className="text-sm">
              <a
                href="#"
                className="font-medium text-blue-400 hover:text-blue-500 transition-colors"
              >
                فراموشی رمز عبور؟
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full h-12 flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 focus:ring-blue-500 transition-all duration-200 active:scale-[0.98]"
            >
              ورود به حساب کاربری موقتا غیرفعاله!
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-white">
          <Link
            href="/"
            className="font-medium text-blue-400 hover:text-blue-500 transition-colors"
          >
            بازگشت به صفحه اصلی
          </Link>
        </p>
      </div>
    </div>
  );
}