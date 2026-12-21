"use client";

import Link from "next/link";
import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/router";

/* ---------- آیکون‌های SVG خطی (هم‌ریتم با بقیه سایت) ---------- */
const Icon = {
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  ),
  searchLg: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
  closeSm: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
    </svg>
  ),
  film: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
    </svg>
  ),
  starFilled: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
    </svg>
  ),
  news: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
    </svg>
  ),
  doc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
    </svg>
  ),
  sparkles: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
    </svg>
  ),
  login: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-[18px] h-[18px]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
    </svg>
  ),
};

function Header() {
  const router = useRouter();

  /* ---------- جستجو: ایندکس فیلم‌ها ---------- */
  const [allMovies, setAllMovies] = useState([]);
  useEffect(() => {
    fetch("/api/search-index")
      .then((r) => r.json())
      .then((res) => setAllMovies(res.data || []))
      .catch(() => setAllMovies([]));
  }, []);

  /* ---------- دراپ‌داون‌های دسکتاپ ---------- */
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  const [isGenreDropdownOpen, setIsGenreDropdownOpen] = useState(false);
  const genreDropdownRef = useRef(null);
  const genreTriggerRef = useRef(null);

  /* ---------- منوی موبایل ---------- */
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  /* ---------- جستجوی موبایل ---------- */
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  /* ---------- جستجوی دسکتاپ ---------- */
  const [desktopSearchQuery, setDesktopSearchQuery] = useState("");
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const desktopSearchRef = useRef(null);
  const desktopSearchInputRef = useRef(null);

  /* ---------- بستن دراپ‌داون‌ها با کلیک بیرون ---------- */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        genreDropdownRef.current &&
        !genreDropdownRef.current.contains(event.target) &&
        genreTriggerRef.current &&
        !genreTriggerRef.current.contains(event.target)
      ) {
        setIsGenreDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutsideDesktopSearch = (event) => {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(event.target) &&
        !event.target.closest(".desktop-search-icon")
      ) {
        setDesktopSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutsideDesktopSearch);
    return () =>
      document.removeEventListener("mousedown", handleClickOutsideDesktopSearch);
  }, []);

  /* ---------- بستن منوی موبایل با کلیک بیرون از دراور ---------- */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-button")
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  /* ---------- بستن با Escape ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (isSearchOpen) {
        setIsSearchOpen(false);
        setSearchQuery("");
      } else if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, isMobileMenuOpen]);

  /* ---------- قفل اسکرول وقتی دراور یا مودال جستجو باز است ---------- */
  useEffect(() => {
    const open = isMobileMenuOpen || isSearchOpen;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen, isSearchOpen]);

  /* ---------- منطق جستجو ---------- */
  const desktopSearchResults = useMemo(() => {
    if (!desktopSearchQuery.trim()) return [];
    const query = desktopSearchQuery.toLowerCase().trim();
    const results = allMovies.filter((movie) => {
      const title = (movie.title || "").toLowerCase();
      const searchTitle = (movie.searchTitle || "").toLowerCase();
      const cleanedTitle = title.replace(/^(دانلود فیلم|دانلود سریال)\s+/i, "");
      return (
        title.includes(query) ||
        cleanedTitle.includes(query) ||
        searchTitle.includes(query)
      );
    });
    return results.slice(0, 5);
  }, [desktopSearchQuery, allMovies]);

  const mobileSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();
    const results = allMovies.filter((movie) => {
      const title = (movie.title || "").toLowerCase();
      const cleanedTitle = title.replace(/^(دانلود فیلم|دانلود سریال)\s+/i, "");
      return title.includes(query) || cleanedTitle.includes(query);
    });
    return results.slice(0, 5);
  }, [searchQuery, allMovies]);

  const cleanTitle = (t) =>
    (t || "").replace(/^(دانلود فیلم|دانلود سریال)\s+/i, "").trim();

  const handleResultClick = (slug) => {
    setDesktopSearchOpen(false);
    setDesktopSearchQuery("");
    setIsSearchOpen(false);
    setSearchQuery("");
    window.location.href = `/${slug}`;
  };

  const getGenreText = (movie) => {
    if (movie.genreOne && movie.genreTwo) {
      return `${movie.genreOne} / ${movie.genreTwo}`;
    }
    return movie.genreOne || movie.genre || movie.genreTwo || "نامشخص";
  };

  const getYear = (movie) => {
    if (movie.year) return movie.year;
    const yearMatch = movie.title?.match(/\d{4}/);
    return yearMatch ? yearMatch[0] : "";
  };

  /* ---------- داده‌های ناوبری ---------- */
  const mainLinks = [
    { name: "خانه", href: "/", icon: Icon.home },
    { name: "فیلم‌ها", href: "/movies", icon: Icon.film },
    { name: "برترین‌ها", href: "/movies?sort=score", icon: Icon.star },
    { name: "اخبار سینما", href: "/news", icon: Icon.news },
    { name: "مقالات", href: "/articles", icon: Icon.doc },
    { name: "پیشنهادی", href: "/recommended", icon: Icon.sparkles },
    { name: "درباره ما", href: "/about-us", icon: Icon.info },
  ];

  const quickLinks = [
    { name: "خانه", href: "/" },
    { name: "فیلم‌ها", href: "/movies" },
    { name: "سریال‌ها", href: "/movies?category=سریال" },
    { name: "انیمیشن", href: "/movies?category=انیمیشن" },
    { name: "برترین‌ها", href: "/movies?sort=score" },
    { name: "اخبار سینما", href: "/news" },
    { name: "مقالات", href: "/articles" },
    { name: "پیشنهادی", href: "/recommended" },
  ];

  const categories = [
    { name: "سینمایی", href: "/movies?category=سینمایی" },
    { name: "سریال", href: "/movies?category=سریال" },
    { name: "مینی سریال", href: "/movies?category=مینی%20سریال" },
    { name: "انیمیشن", href: "/movies?category=انیمیشن" },
  ];

  const genres = [
    { name: "اکشن", href: "/movies?genre=اکشن" },
    { name: "کمدی", href: "/movies?genre=کمدی" },
    { name: "درام", href: "/movies?genre=درام" },
    { name: "ترسناک", href: "/movies?genre=ترسناک" },
  ];

  /* ---------- تشخیص لینک فعال (برای هایلایت منو/چیپ‌ها) ---------- */
  const isActive = (href) => {
    const [path, query] = href.split("?");
    if (router.pathname !== path) return false;
    if (!query) {
      return !router.query.category && !router.query.genre && !router.query.sort;
    }
    const params = new URLSearchParams(query);
    for (const [k, v] of params.entries()) {
      if (String(router.query[k] ?? "") !== v) return false;
    }
    return true;
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      {/* ================= هدر اصلی (چسبان در موبایل) ================= */}
      <header className="sticky top-0 z-30 lg:static lg:mt-10">
        <div className=" backdrop-blur-lg border-b border-white/[0.06] lg:bg-transparent lg:backdrop-blur-none lg:border-0">
          <div className="w-full px-4 py-2 flex items-center lg:w-[90%] lg:mx-auto lg:px-0 lg:py-0">
            {/* لوگو + ناوبری دسکتاپ */}
            <div className="flex flex-1 lg:w-[60%] items-center">
              <Link href="/" className="shrink-0">
                <h1 className="text-white text-xl sm:text-2xl lg:text-4xl whitespace-nowrap">
                  اسکای مووی
                </h1>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex h-10 items-center justify-center">
                <ul className="flex h-10 items-center justify-center pr-8 pl-8">
                  <Link href="/" className="pr-3 text-lg">
                    خانه
                  </Link>
                  <Link href="/movies" className="pr-9 text-lg">
                    فیلم ها
                  </Link>
                  <Link href="/about-us" className="pr-9 text-lg">
                    درباره ما
                  </Link>
                </ul>
                <div className="flex">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6 text-amber-300"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <Link className="text-lg pr-1" href="#">
                    خرید اشتراک ویژه
                  </Link>
                </div>
              </div>
            </div>

            {/* بخش راست: جستجو / ورود / منو */}
            <div className="flex items-center justify-end gap-1 sm:gap-2 lg:gap-4">
              {/* Desktop Search */}
              <div
                className="hidden lg:flex h-10 items-center relative"
                ref={desktopSearchRef}
              >
                <input
                  ref={desktopSearchInputRef}
                  placeholder="چه فیلمی میخوای ببینی؟"
                  className="bg-gray-800 p-2 rounded-r-xl w-60 transition-all"
                  type="text"
                  value={desktopSearchQuery}
                  onChange={(e) => {
                    setDesktopSearchQuery(e.target.value);
                    setDesktopSearchOpen(true);
                  }}
                  onFocus={() => setDesktopSearchOpen(true)}
                />
                <button
                  className="desktop-search-icon"
                  onClick={() => {
                    if (desktopSearchQuery.trim()) {
                      setDesktopSearchOpen(true);
                    }
                  }}
                  aria-label="جستجو"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-9 rounded-l-xl bg-amber-300 text-gray-800 p-1 cursor-pointer hover:bg-amber-400 transition-colors"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {desktopSearchOpen && desktopSearchQuery.trim() && (
                  <div className="absolute top-full left-0 mt-2 w-full bg-gray-900 rounded-xl border border-gray-700 shadow-2xl backdrop-blur-sm z-50 overflow-hidden">
                    <div className="max-h-96 overflow-y-auto">
                      {desktopSearchResults.length > 0 ? (
                        desktopSearchResults.map((movie) => (
                          <div
                            key={movie.id}
                            onClick={() => handleResultClick(movie.slug)}
                            className="flex items-center gap-3 p-3 hover:bg-gray-800 transition-colors cursor-pointer border-b border-gray-800 last:border-b-0"
                          >
                            {movie.img ? (
                              <Image
                                src={movie.img}
                                alt={movie.title}
                                width={40}
                                height={60}
                                className="w-10 h-[60px] rounded-lg object-cover flex-shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-[60px] bg-gray-700 rounded-lg flex-shrink-0"></div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-medium truncate">
                                {cleanTitle(movie.title)}
                              </p>
                              <div className="flex gap-2 text-xs text-gray-400">
                                <span>{getYear(movie)}</span>
                                {getYear(movie) && <span>•</span>}
                                <span>{getGenreText(movie)}</span>
                              </div>
                              {movie.country && (
                                <p className="text-xs text-gray-500">
                                  {movie.country}
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-400">
                          نتیجه‌ای یافت نشد
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Search Button (44x44) */}
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="جستجو"
                className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl text-zinc-300 hover:bg-white/5 active:scale-95 transition"
              >
                {Icon.searchLg}
              </button>

              {/* Auth Link (desktop only) */}
              <div className="hidden lg:block text-lg">
                <Link
                  href="/login"
                  className="hover:text-amber-300 transition-colors whitespace-nowrap"
                >
                  ورود / ثبت نام
                </Link>
              </div>

              {/* Mobile Menu Button (44x44) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="منو"
                aria-expanded={isMobileMenuOpen}
                className="mobile-menu-button lg:hidden w-11 h-11 flex items-center justify-center rounded-xl text-white hover:bg-white/5 active:scale-95 transition"
              >
                {Icon.menu}
              </button>
            </div>
          </div>
        </div>
      </header>

    

      {/* ================= نوار دسته‌بندی دسکتاپ ================= */}
      <div className="hidden lg:block">
        <div className="w-[90%] mx-auto mt-8">
          <div className="border-gray-700 border-2 rounded-xl">
            <div className="flex justify-between p-5 text-lg">
              <div className="flex cursor-pointer relative">
                <span
                  ref={triggerRef}
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  دسته بندی ها
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 mr-1 text-amber-300 transition-transform duration-300"
                  style={{
                    transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="flex cursor-pointer relative">
                <span
                  ref={genreTriggerRef}
                  onMouseEnter={() => setIsGenreDropdownOpen(true)}
                  onMouseLeave={() => setIsGenreDropdownOpen(false)}
                >
                  ژانر ها
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 mr-1 text-amber-300 transition-transform duration-300"
                  style={{
                    transform: isGenreDropdownOpen
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  }}
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <Link href={"/news"}>اخبار سینما</Link>
              <Link href={"/articles"}>مقالات</Link>
              <Link href="/movies?sort=score">فیلم سریال های برتر</Link>
              <Link href={"/recommended"}>پیشنهادی</Link>
            </div>
          </div>

          <div className="flex">
            <div
              ref={dropdownRef}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div
                className={`w-32 bg-gray-900 rounded-xl mt-2 mr-4 p-2 transition-all duration-300 ease-in-out overflow-hidden ${
                  isDropdownOpen
                    ? "opacity-100 max-h-96 translate-y-0"
                    : "opacity-0 max-h-0 translate-y-2"
                }`}
              >
                <div className="grid text-lg gap-y-3">
                  {categories.map((cat, idx) => (
                    <Link
                      key={idx}
                      href={cat.href}
                      className="hover:text-amber-300 transition-colors duration-200"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div
              ref={genreDropdownRef}
              onMouseEnter={() => setIsGenreDropdownOpen(true)}
              onMouseLeave={() => setIsGenreDropdownOpen(false)}
            >
              <div
                className={`w-32 bg-gray-900 rounded-xl mt-2 mr-22 p-2 transition-all duration-300 ease-in-out overflow-hidden ${
                  isGenreDropdownOpen
                    ? "opacity-100 max-h-96 translate-y-0"
                    : "opacity-0 max-h-0 translate-y-2"
                }`}
              >
                <div className="grid text-lg gap-y-3">
                  {genres.map((genre, idx) => (
                    <Link
                      key={idx}
                      href={genre.href}
                      className="hover:text-amber-300 transition-colors duration-200"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= دراور منوی موبایل ================= */}
      <aside
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="منوی موبایل"
        inert={!isMobileMenuOpen}
        className={`lg:hidden fixed top-0 bottom-0 right-0 w-[85vw] max-w-[340px] bg-gray-900 border-l border-white/[0.06] shadow-2xl z-50 transition-transform duration-300 ease-out flex flex-col ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* سربرگ دراور */}
        <div className="shrink-0 h-14 px-4 flex items-center justify-between border-b border-white/[0.06]">
          <Link href="/" onClick={closeMobileMenu} className="flex items-center gap-1">
            <span className="text-lg text-white">اسکای مووی</span>
          </Link>
          <button
            onClick={closeMobileMenu}
            aria-label="بستن منو"
            className="w-10 h-10 flex items-center justify-center rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 active:scale-95 transition"
          >
            {Icon.close}
          </button>
        </div>

        {/* بدنه دراور */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          {/* لینک‌های اصلی */}
          <nav className="space-y-0.5">
            {mainLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.name}
                  href={l.href}
                  onClick={closeMobileMenu}
                  className={`flex items-center gap-3 h-12 px-3 rounded-xl text-[15px] transition-colors ${
                    active
                      ? "bg-gray-800 text-white"
                      : "text-zinc-200 hover:bg-white/[0.04] active:bg-white/[0.08] font-medium"
                  }`}
                >
                  <span className={active ? "text-white" : "text-zinc-600"}>
                    {l.icon}
                  </span>
                  <span>{l.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* دسته‌بندی‌ها */}
          <div className="mt-5">
            <p className="px-3 mb-3 text-[13px] text-zinc-400">
              دسته‌بندی‌ها
            </p>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => {
                const active = isActive(c.href);
                return (
                  <Link
                    key={c.name}
                    href={c.href}
                    onClick={closeMobileMenu}
                    className={`flex items-center justify-center h-10 rounded-xl text-[13px] font-medium border transition-colors ${
                      active
                        ? "bg-white/[0.03] border-gray-300 text-white"
                        : "bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:bg-white/[0.06]"
                    }`}
                  >
                    {c.name}
                  </Link>
                );
              })}
            </div>
          </div>

          
        </div>

        {/* فوتر دراور: ورود + اشتراک */}
        <div className="shrink-0 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/[0.06] space-y-2.5">
          <Link
            href="/login"
            onClick={closeMobileMenu}
            className="flex items-center justify-center gap-2 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] text-zinc-200 text-sm font-medium hover:bg-white/[0.08] active:scale-[0.99] transition"
          >
            {Icon.login}
            <span>ورود / ثبت نام</span>
          </Link>
          <Link
            href="#"
            onClick={closeMobileMenu}
            className="flex items-center justify-center gap-2 h-11 rounded-xl bg-amber-500 text-black text-sm font-bold hover:bg-amber-400 active:scale-[0.99] transition"
          >
            {Icon.starFilled}
            <span>خرید اشتراک ویژه</span>
          </Link>
        </div>
      </aside>

      {/* بک‌دراپ دراور */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 backdrop-blur-sm"
          onClick={closeMobileMenu}
        />
      )}

      {/* ================= مودال جستجوی موبایل ================= */}
      {isSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="جستجو"
          className="lg:hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col"
        >
          {/* نوار بالا: بستن + اینپوت */}
          <div className="shrink-0 px-3 pt-4 pb-3 flex items-center gap-2 border-b border-white/[0.06]">
            <button
              onClick={closeSearch}
              aria-label="بستن جستجو"
              className="shrink-0 w-11 h-11 flex items-center justify-center rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 active:scale-95 transition"
            >
              {Icon.close}
            </button>

            <div className="relative flex-1">
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                {Icon.search}
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="نام فیلم، سریال یا بازیگر..."
                autoFocus
                className="w-full h-12 bg-white/[0.05] border border-white/10 rounded-2xl pr-11 pl-11 text-[15px] text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:bg-white/[0.07] outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="پاک کردن جستجو"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-zinc-500 hover:text-white hover:bg-white/10 transition"
                >
                  {Icon.closeSm}
                </button>
              )}
            </div>
          </div>

          {/* بدنه نتایج */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
            {!searchQuery.trim() ? (
              <>
                <p className="text-xs text-zinc-500 mb-3">
                  شاید این فیلم‌ها را بپسندی
                </p>
                <div className="space-y-1.5">
                  {allMovies.slice(0, 5).map((movie) => (
                    <button
                      key={movie.id}
                      type="button"
                      onClick={() => handleResultClick(movie.slug)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-white/[0.04] active:bg-white/[0.08] text-right transition"
                    >
                      {movie.img ? (
                        <Image
                          src={movie.img}
                          alt={movie.title}
                          width={44}
                          height={64}
                          className="w-11 h-16 rounded-lg object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-16 bg-white/[0.06] rounded-lg shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] text-zinc-100 font-medium truncate">
                          {cleanTitle(movie.title)}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5 truncate">
                          {getYear(movie) || "—"} • {getGenreText(movie)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : mobileSearchResults.length > 0 ? (
              <>
                <p className="text-xs text-zinc-500 mb-3">
                  {mobileSearchResults.length} نتیجه
                </p>
                <div className="space-y-1.5">
                  {mobileSearchResults.map((movie) => (
                    <button
                      key={movie.id}
                      type="button"
                      onClick={() => handleResultClick(movie.slug)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-white/[0.04] active:bg-white/[0.08] text-right transition"
                    >
                      {movie.img ? (
                        <Image
                          src={movie.img}
                          alt={movie.title}
                          width={44}
                          height={64}
                          className="w-11 h-16 rounded-lg object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-16 bg-white/[0.06] rounded-lg shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-[15px] text-zinc-100 font-medium truncate">
                          {cleanTitle(movie.title)}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 mt-0.5">
                          {getYear(movie) && <span>{getYear(movie)}</span>}
                          {getYear(movie) && <span>•</span>}
                          <span>{getGenreText(movie)}</span>
                          {movie.country && (
                            <>
                              <span>•</span>
                              <span>{movie.country}</span>
                            </>
                          )}
                        </div>
                      </div>
                      {movie.score && movie.score !== "*" && (
                        <span className="shrink-0 text-xs font-bold text-amber-400">
                          ⭐ {movie.score}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <div className="mx-auto w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-500 mb-4">
                  {Icon.search}
                </div>
                <p className="text-sm text-zinc-300 font-medium">
                  نتیجه‌ای یافت نشد
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  عبارت دیگری را امتحان کنید
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Header;