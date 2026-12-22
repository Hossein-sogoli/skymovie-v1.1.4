import React, { useEffect } from "react";

function Step({ number, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="shrink-0 w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center justify-center mt-0.5">
        {number}
      </span>
      <p className="text-sm leading-7 text-gray-300">{children}</p>
    </li>
  );
}

export default function DownloadTutorialModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="آموزش دانلود فیلم"
    >
      {/* بک‌دراپ */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* بدنه مودال */}
      <div
        className="relative w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.6}
              stroke="currentColor"
              className="w-5 h-5 text-amber-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
              />
            </svg>
            <h2 className="text-base text-gray-100">
              آموزش دانلود فیلم
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* محتوا */}
        <div className="px-5 py-4 max-h-[70vh] overflow-y-auto">
          <p className="text-sm leading-7 text-gray-400 mb-4">
            دانلود فیلم‌ها از طریق ربات تلگرام اسکای مووی انجام می‌شود. مراحل
            زیر را دنبال کنید:
          </p>

          <ol className="space-y-3">
            <Step number="۱">
              روی دکمه <span className="text-amber-400 font-medium">دانلود</span>{" "}
              در کیفیت مورد نظر (۱۰۸۰ یا ۷۲۰) کلیک کنید.
            </Step>
            <Step number="۲">
              به ربات تلگرام اسکای مووی هدایت می‌شوید.
            </Step>
            <Step number="۳">
              در تلگرام روی دکمه <span className="text-amber-400 font-medium">Start</span>{" "}
              یا «شروع» بزنید.
            </Step>
            <Step number="۴">
              دکمه <span className="text-amber-400 font-medium">دریافت فایل</span>{" "}
              را انتخاب کنید.
            </Step>
            <Step number="۵">
              فایل فیلم برای شما ارسال می‌شود؛ آن را ذخیره یا دانلود کنید.
            </Step>
          </ol>

          <p className="mt-5 text-xs leading-6 text-gray-500">
            اگر تلگرام روی دستگاه شما نصب نیست، ابتدا آن را نصب کنید و سپس
            مراحل را تکرار کنید.
          </p>
        </div>

        {/* فوتر */}
        <div className="px-5 py-4 border-t border-gray-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 h-11 rounded-xl bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-black text-sm transition-colors cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}