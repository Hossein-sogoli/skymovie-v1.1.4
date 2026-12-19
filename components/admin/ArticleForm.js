import { useState } from "react";
import { useRouter } from "next/router";

/* ---------- استایل‌های مشترک فیلدها ---------- */
const inputClass =
  "w-full bg-gray-800 p-3 rounded-xl border border-gray-700 focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/15 outline-none transition-all text-sm text-zinc-100 placeholder:text-zinc-600";
const labelClass = "block text-xs font-medium text-zinc-400 mb-1.5";
const helpClass = "text-[11px] text-zinc-500 mt-1.5 leading-relaxed";

const iconBtnClass =
  "p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer";
const deleteBtnClass =
  "p-1.5 rounded-lg text-red-400/80 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer";
const addBtnClass =
  "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-gray-700 hover:border-amber-500/50 hover:text-amber-400 text-zinc-300 text-xs font-medium transition-colors cursor-pointer";

/* ---------- آیکون‌های SVG (outline) ---------- */
const Icon = {
  doc: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  calendar: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  ),
  layers: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" />
    </svg>
  ),
  image: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  ),
  paragraph: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  ),
  plus: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  arrowUp: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
    </svg>
  ),
  arrowDown: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  ),
  trash: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  ),
  alert: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
    </svg>
  ),
  imageSm: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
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

export default function ArticleForm({ initialData = null, articleId = null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: initialData?.title || "",
    img: initialData?.img || "",
    imgArticleOne: initialData?.imgArticleOne || "",
    Author: initialData?.Author || "",
    Date: initialData?.Date || "",
    readingTime: initialData?.readingTime || "",
    type: initialData?.type || "article",
    content: initialData?.content || [],
  });

  const setField = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const addBlock = (type) => {
    const newBlock =
      type === "paragraph"
        ? { type: "paragraph", text: "" }
        : { type: "image", src: "", alt: "", caption: "" };
    setForm((prev) => ({ ...prev, content: [...prev.content, newBlock] }));
  };

  const updateBlock = (index, field, value) => {
    const updated = [...form.content];
    updated[index] = { ...updated[index], [field]: value };
    setField("content", updated);
  };

  const removeBlock = (index) => {
    setField(
      "content",
      form.content.filter((_, i) => i !== index)
    );
  };

  const moveBlock = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= form.content.length) return;
    const updated = [...form.content];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setField("content", updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const method = articleId ? "PUT" : "POST";
      const url = articleId
        ? `/api/admin/articles/${articleId}`
        : "/api/admin/articles";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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

      router.push("/admin/articles");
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

      {/* ---------- ۱. اطلاعات اصلی مقاله ---------- */}
      <SectionCard
        icon={Icon.doc}
        title="اطلاعات اصلی مقاله"
        desc="عنوان و تصاویر مقاله؛ تصویر اصلی در کارت‌های لیست مقالات و بالای صفحه مقاله نمایش داده می‌شود."
      >
        <div className="space-y-4">
          <div>
            <label className={labelClass}>عنوان مقاله *</label>
            <input
              value={form.title}
              onChange={(e) => setField("title", e.target.value)}
              required
              placeholder="عنوان کامل مقاله یا خبر را وارد کنید..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>لینک تصویر اصلی (URL) *</label>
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
                  آدرس مستقیم تصویر شاخص مقاله؛ پیش‌نمایش در کنار فیلد نمایش
                  داده می‌شود.
                </p>
              </div>
              <div className="w-40 h-24 shrink-0 rounded-xl border border-gray-700 bg-gray-800 overflow-hidden flex items-center justify-center text-zinc-600">
                {form.img ? (
                  <img
                    src={form.img}
                    alt="پیش‌نمایش تصویر اصلی"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[10px]">
                    {Icon.imageSm}
                    <span>پیش‌نمایش</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>لینک تصویر دوم (اختیاری)</label>
            <input
              value={form.imgArticleOne}
              onChange={(e) => setField("imgArticleOne", e.target.value)}
              dir="ltr"
              placeholder="https://..."
              className={`${inputClass} text-left`}
            />
            <p className={helpClass}>
              اختیاری؛ می‌توانید خالی بگذارید. برای تصاویر داخل متن مقاله از
              بلوک‌های «تصویر» در بخش محتوای مقاله استفاده کنید.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* ---------- ۲. اطلاعات انتشار ---------- */}
      <SectionCard
        icon={Icon.calendar}
        title="اطلاعات انتشار"
        desc="این اطلاعات در هدر مقاله (نام نویسنده، تاریخ، زمان مطالعه و نوع انتشار) نمایش داده می‌شوند."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>نویسنده</label>
            <input
              value={form.Author}
              onChange={(e) => setField("Author", e.target.value)}
              placeholder="نام نویسنده"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>تاریخ انتشار</label>
            <input
              value={form.Date}
              onChange={(e) => setField("Date", e.target.value)}
              placeholder="۱۴۰۵/۹/۱۵"
              className={inputClass}
            />
            <p className={helpClass}>
              همان‌طور که وارد می‌کنید نمایش داده می‌شود (مثلاً ۱۴۰۵/۹/۱۵).
            </p>
          </div>

          <div>
            <label className={labelClass}>زمان مطالعه</label>
            <input
              value={form.readingTime}
              onChange={(e) => setField("readingTime", e.target.value)}
              placeholder="زمان مطالعه پانزده دقیقه"
              className={inputClass}
            />
            <p className={helpClass}>
              این متن دقیقاً زیر عنوان مقاله نمایش داده می‌شود.
            </p>
          </div>

          <div>
            <label className={labelClass}>نوع محتوا</label>
            <select
              value={form.type}
              onChange={(e) => setField("type", e.target.value)}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="article">مقاله</option>
              <option value="cinemaNews">خبر سینما</option>
            </select>
            <p className={helpClass}>
              «مقاله» در صفحه مقالات و «خبر سینما» در صفحه اخبار نمایش داده
              می‌شود.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* ---------- ۳. محتوای مقاله ---------- */}
      <SectionCard
        icon={Icon.layers}
        title="محتوای مقاله"
        desc="متن مقاله را به صورت بلوک‌های پاراگراف و تصویر بچینید؛ ترتیب نمایش در صفحه مقاله همان ترتیب همین بلوک‌هاست."
      >
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            type="button"
            onClick={() => addBlock("paragraph")}
            className={addBtnClass}
          >
            {Icon.plus}
            افزودن پاراگراف
          </button>
          <button
            type="button"
            onClick={() => addBlock("image")}
            className={addBtnClass}
          >
            {Icon.plus}
            افزودن تصویر
          </button>
        </div>

        {form.content.length === 0 ? (
          <div className="text-center text-sm text-zinc-500 py-10 border border-dashed border-gray-800 rounded-2xl">
            هنوز بلوکی اضافه نشده است. با دکمه‌های بالا اولین پاراگراف یا تصویر
            را اضافه کنید.
          </div>
        ) : (
          <div className="space-y-4">
            {form.content.map((block, idx) => (
              <div
                key={idx}
                className="bg-gray-800/50 border border-gray-700/80 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-full">
                      {block.type === "paragraph"
                        ? Icon.paragraph
                        : Icon.imageSm}
                      {block.type === "paragraph" ? "پاراگراف" : "تصویر"}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      بلوک {idx + 1}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, -1)}
                      disabled={idx === 0}
                      className={iconBtnClass}
                      title="انتقال به بالا"
                      aria-label="انتقال به بالا"
                    >
                      {Icon.arrowUp}
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(idx, 1)}
                      disabled={idx === form.content.length - 1}
                      className={iconBtnClass}
                      title="انتقال به پایین"
                      aria-label="انتقال به پایین"
                    >
                      {Icon.arrowDown}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeBlock(idx)}
                      className={deleteBtnClass}
                      title="حذف بلوک"
                      aria-label="حذف بلوک"
                    >
                      {Icon.trash}
                    </button>
                  </div>
                </div>

                {block.type === "paragraph" ? (
                  <textarea
                    value={block.text}
                    onChange={(e) =>
                      updateBlock(idx, "text", e.target.value)
                    }
                    rows={4}
                    placeholder="متن پاراگراف را اینجا بنویسید..."
                    className={`${inputClass} resize-y leading-relaxed`}
                  />
                ) : (
                  <div className="space-y-3">
                    <div>
                      <label className={labelClass}>لینک تصویر (URL)</label>
                      <input
                        value={block.src}
                        onChange={(e) =>
                          updateBlock(idx, "src", e.target.value)
                        }
                        dir="ltr"
                        placeholder="https://..."
                        className={`${inputClass} text-left`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>
                          متن جایگزین (alt)
                        </label>
                        <input
                          value={block.alt}
                          onChange={(e) =>
                            updateBlock(idx, "alt", e.target.value)
                          }
                          placeholder="توضیح کوتاه تصویر برای دسترس‌پذیری"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          توضیح زیر تصویر (caption)
                        </label>
                        <input
                          value={block.caption}
                          onChange={(e) =>
                            updateBlock(idx, "caption", e.target.value)
                          }
                          placeholder="مثلاً: صحنه‌ای از فیلم"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {block.src && (
                      <img
                        src={block.src}
                        alt={block.alt}
                        referrerPolicy="no-referrer"
                        className="w-48 max-w-full rounded-xl border border-gray-700"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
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
          ) : articleId ? (
            "ذخیره تغییرات"
          ) : (
            "انتشار مقاله"
          )}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/articles")}
          className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-zinc-200 text-sm transition-colors cursor-pointer"
        >
          انصراف
        </button>
      </div>
    </form>
  );
}