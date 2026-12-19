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
    // min-h-full جایگزین min-h-screen شد تا با ارتفاع والد (h-screen) هماهنگ شود
    <div
      className="w-full min-h-full flex items-center justify-center px-4 py-8 relative z-10"
      dir="rtl"
    >
      <div className="w-full max-w-md rounded-2xl p-8 space-y-8 bg-black/40 backdrop-blur-md border border-gray-700 shadow-2xl md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none">
        
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">به اسکای مووی خوش آمدید !</h2>
          <p className="mt-4 text-sm text-gray-400">
            برای ورود به اسکای مووی اطلاعات خود را وارد کنید.
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="appearance-none block w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors sm:text-sm text-white"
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="appearance-none block w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors sm:text-sm text-white"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-2">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
              />
              <label
                htmlFor="remember-me"
                className="text-sm text-white cursor-pointer"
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
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-[16px] text-white bg-blue-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 active:scale-[0.98]"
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