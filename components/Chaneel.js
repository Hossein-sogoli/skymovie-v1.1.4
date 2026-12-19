import React from "react";
import Link from "next/link";

function Chaneel() {
  return (
    /* در موبایل flex-row (کنار هم) و در دسکتاپ lg:flex-col (زیر هم) */
    <div className="flex flex-row lg:mx-3 lg:flex-col gap-4 lg:gap-6 w-[97.5%]">
      {/* Telegram */}
      <a
        href={"https://t.me/sky_movie_ir"}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          /* در موبایل عرض نصف صفحه (w-1/2) و در دسکتاپ تمام عرض (w-full) */
          className="w-1/2 lg:w-full h-auto rounded-xl cursor-pointer object-cover"
          src="/img/telegram.webp"
          alt="Telegram"
        />
      </a>

      {/* Instagram */}
      <a
        href={
          "https://www.instagram.com/sky_movie___?utm_source=qr&jplx=MmNxd25kMm1qaWk="
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          className="w-1/2 lg:w-full h-auto rounded-xl cursor-pointer object-cover"
          src="/img/instagram.png"
          alt="Instagram"
        />
      </a>
    </div>
  );
}

export default Chaneel;
