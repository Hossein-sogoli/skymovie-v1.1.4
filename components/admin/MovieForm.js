import { useState } from "react";
import { useRouter } from "next/router";

/* ---------- استایل‌های مشترک فیلدها ---------- */
const inputClass =
  "w-full bg-gray-800 p-3 rounded-xl border border-gray-700 focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/15 outline-none transition-all text-sm text-zinc-100 placeholder:text-zinc-600";
const labelClass = "block text-xs font-medium text-zinc-400 mb-1.5";
const helpClass = "text-[11px] text-zinc-500 mt-1.5 leading-relaxed";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  film: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  tag: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
    </svg>
  ),
  star: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
  ),
  doc: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  image: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  ),
  alert: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
    </svg>
  ),
};

const Spinner = (
  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

/* ---------- کارت بخش فرم ---------- */
function SectionCard({ icon, title, desc, children }) {
  return (
    <section className="bg-gray-900 border border-gray-800 rounded-2xl p-5 sm:p-6">
      <div className="flex items-start gap-3 mb-5">
        <div className="p-2.5 rounded-xl bg-gray-800 border border-gray-700 text-zinc-300 shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-base text-white">{title}</h3>
          {desc && (
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{desc}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

export default function MovieForm({ initialData = null, movieId = null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: initialData?.title || "",
    img: initialData?.img || "",
    category: initialData?.category || "سینمایی",
    genreOne: initialData?.genreOne || "",
    genreTwo: initialData?.genreTwo || "",
    country: initialData?.country || "",
    time: initialData?.time || "",
    score: initialData?.score ?? "",
    ageRating: initialData?.ageRating || "+12",
    mood: Array.isArray(initialData?.mood)
      ? initialData.mood.join(", ")
      : initialData?.mood || "",
    summary: initialData?.summary || "",
  });

  const setField = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const method = movieId ? "PUT" : "POST";
      const url = movieId ? `/api/admin/movies/${movieId}` : "/api/admin/movies";

      // نرمال‌سازی کاماهای فارسی برای فیلد مودها
      const payload = {
        ...form,
        mood:
          typeof form.mood === "string"
            ? form.mood.replace(/،/g, ",")
            : form.mood,
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      let json = {};
      try {
        json = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(`پاسخ نامعتبر از سرور (کد ${res.status})`);
      }

      if (!res.ok) {
        throw new Error(json.error || `خطای سرور (کد ${res.status})`);
      }

      router.push("/admin/movies");
    } catch (err) {
      setError(err.message || "خطا در ذخیره‌سازی");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {error && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-300 p-3.5 rounded-xl text-sm">
          {Icon.alert}
          <span>{error}</span>
        </div>
      )}

      {/* ---------- ۱. اطلاعات اصلی ---------- */}
      <SectionCard
        icon={Icon.film}
        title="اطلاعات اصلی فیلم"
        desc="عنوان و پوستر فیلم؛ عنوان در لیست‌ها، جستجو و صفحه اختصاصی فیلم نمایش داده می‌شود."
      >
        <div className="space-y-4">
          <div>
            <label className={labelClass}>عنوان فیلم *</label>
            <input
              value={form.title}
              onChange={(e) => setField("title", e.target.value)}
              required
              placeholder="مثلاً: دانلود فیلم شاه نقش"
              className={inputClass}
            />
            <p className={helpClass}>
              همان‌طور که وارد می‌کنید در کارت‌ها و عنوان صفحه فیلم نمایش داده
              می‌شود؛ پیشنهاد می‌شود نام فارسی و لاتین را در همین فیلد بیاورید.
            </p>
          </div>

          <div>
            <label className={labelClass}>لینک پوستر فیلم (URL) *</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  value={form.img}
                  onChange={(e) => setField("img", e.target.value)}
                  required
                  dir="ltr"
                  placeholder="https://..."
                  className={`${inputClass} text-left`}
                />
                <p className={helpClass}>
                  آدرس مستقیم تصویر پوستر را وارد کنید؛ تصویر بلافاصله در کنار
                  فیلد پیش‌نمایش داده می‌شود.
                </p>
              </div>
              <div className="w-24 h-36 shrink-0 rounded-xl border border-gray-700 bg-gray-800 overflow-hidden flex items-center justify-center text-zinc-600">
                {form.img ? (
                  <img
                    src={form.img}
                    alt="پیش‌نمایش پوستر"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[10px]">
                    {Icon.image}
                    <span>پیش‌نمایش</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* ---------- ۲. دسته‌بندی و مشخصات ---------- */}
      <SectionCard
        icon={Icon.tag}
        title="دسته‌بندی و مشخصات"
        desc="این مقادیر برای فیلترهای صفحه فیلم‌ها (دسته‌بندی، ژانر، کشور و مدت زمان) استفاده می‌شوند."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>دسته‌بندی</label>
            <select
              value={form.category}
              onChange={(e) => setField("category", e.target.value)}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="سینمایی">سینمایی</option>
              <option value="سریال">سریال</option>
              <option value="مینی سریال">مینی سریال</option>
              <option value="انیمیشن">انیمیشن</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>رده سنی</label>
            <select
              value={form.ageRating}
              onChange={(e) => setField("ageRating", e.target.value)}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="+8">+8</option>
              <option value="+12">+12</option>
              <option value="+16">+16</option>
              <option value="بدون رده‌بندی">بدون رده‌بندی</option>
            </select>
            <p className={helpClass}>
              در سیستم پیشنهاد فیلم برای فیلتر سنی کاربر استفاده می‌شود.
            </p>
          </div>

          <div>
            <label className={labelClass}>ژانر اول</label>
            <input
              value={form.genreOne}
              onChange={(e) => setField("genreOne", e.target.value)}
              placeholder="مثلاً اکشن"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>ژانر دوم (اختیاری)</label>
            <input
              value={form.genreTwo}
              onChange={(e) => setField("genreTwo", e.target.value)}
              placeholder="مثلاً ترسناک"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>کشور سازنده</label>
            <input
              value={form.country}
              onChange={(e) => setField("country", e.target.value)}
              placeholder="مثلاً آمریکا"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>مدت زمان (دقیقه)</label>
            <input
              type="number"
              min={0}
              value={form.time}
              onChange={(e) => setField("time", e.target.value)}
              placeholder="مثلاً 120"
              className={inputClass}
            />
          </div>
        </div>
      </SectionCard>

      {/* ---------- ۳. امتیاز و مودها ---------- */}
      <SectionCard
        icon={Icon.star}
        title="امتیاز و مودهای پیشنهادی"
        desc="امتیاز در کارت فیلم‌ها و مرتب‌سازی «برترین‌ها» استفاده می‌شود؛ مودها ورودی موتور پیشنهاد فیلم هستند."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>امتیاز (عدد یا *)</label>
            <input
              value={form.score}
              onChange={(e) => setField("score", e.target.value)}
              placeholder="مثلاً 7.5 یا *"
              className={inputClass}
            />
            <p className={helpClass}>
              اگر هنوز امتیازی ثبت نشده، مقدار * بگذارید تا در مرتب‌سازی برترین
              فیلم‌ها نادیده گرفته شود.
            </p>
          </div>

          <div>
            <label className={labelClass}>مودها (با کاما جدا کنید)</label>
            <input
              value={form.mood}
              onChange={(e) => setField("mood", e.target.value)}
              placeholder="شاد، خانوادگی، هیجان انگیز"
              className={inputClass}
            />
            <p className={helpClass}>
              نمونه‌ها: شاد، غمگین، هیجان انگیز، عاشقانه، تنهایی، عمیق، ترسناک،
              خانوادگی، دوستانه
            </p>
          </div>
        </div>
      </SectionCard>

      {/* ---------- ۴. خلاصه داستان ---------- */}
      <SectionCard
        icon={Icon.doc}
        title="خلاصه داستان"
        desc="این متن در صفحه اختصاصی فیلم، زیر عنوان و مشخصات، نمایش داده می‌شود."
      >
        <textarea
          value={form.summary}
          onChange={(e) => setField("summary", e.target.value)}
          rows={5}
          placeholder="خلاصه داستان فیلم را در چند خط بنویسید..."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </SectionCard>

      {/* ---------- نوار اکشن ---------- */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-black px-6 py-3 rounded-xl transition-colors disabled:opacity-50 cursor-pointer text-sm"
        >
          {loading ? (
            <>
              {Spinner}
              در حال ذخیره...
            </>
          ) : movieId ? (
            "ذخیره تغییرات"
          ) : (
            "ایجاد فیلم"
          )}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/movies")}
          className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-zinc-200 text-sm transition-colors cursor-pointer"
        >
          انصراف
        </button>
      </div>
    </form>
  );
}