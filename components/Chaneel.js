import React from "react";

function Chaneel() {
  return (
    /* موبایل: دو تصویر کنار هم و برابر | دسکتاپ: زیر هم مثل قبل */
    <div className="flex flex-row lg:flex-col gap-3 sm:gap-4 lg:gap-6 w-full lg:w-[97.5%] lg:mx-3">
      {/* Telegram */}
      <a
        href={"https://t.me/sky_movie_ir"}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-w-0 lg:flex-none"
      >
        <img
          className="w-full h-24 sm:h-28 lg:h-auto rounded-xl cursor-pointer object-cover"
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
        className="flex-1 min-w-0 lg:flex-none"
      >
        <img
          className="w-full h-24 sm:h-28 lg:h-auto rounded-xl cursor-pointer object-cover"
          src="/img/instagram.png"
          alt="Instagram"
        />
      </a>
    </div>
  );
}

export default Chaneel;