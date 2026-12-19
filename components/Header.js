"use client";

import Link from "next/link";
import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";

function Header() {
  // 🎯 همه فیلم‌ها (از API می‌آید)
  const [allMovies, setAllMovies] = useState([]);
  useEffect(() => {
    fetch("/api/search-index")
      .then((r) => r.json())
      .then((res) => setAllMovies(res.data || []))
      .catch(() => setAllMovies([]));
  }, []);

  // State for desktop dropdowns
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  const [isGenreDropdownOpen, setIsGenreDropdownOpen] = useState(false);
  const genreDropdownRef = useRef(null);
  const genreTriggerRef = useRef(null);

  // State for mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [mobileGenresOpen, setMobileGenresOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const mobileMenuRef = useRef(null);
  const searchInputRef = useRef(null);

  // Search states
  const [desktopSearchQuery, setDesktopSearchQuery] = useState("");
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const desktopSearchRef = useRef(null);
  const desktopSearchInputRef = useRef(null);

  // Close mobile menu when clicking outside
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

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutsideSearch = (event) => {
      if (
        isSearchOpen &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target) &&
        !event.target.closest(".search-icon")
      ) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutsideSearch);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideSearch);
    };
  }, [isSearchOpen]);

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
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutsideDesktopSearch
      );
    };
  }, []);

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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Search logic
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
  }, [desktopSearchQuery, allMovies]); // 🎯 allMovies اضافه شد

  const mobileSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase().trim();
    const results = allMovies.filter((movie) => {
      const title = (movie.title || "").toLowerCase();
      const cleanedTitle = title.replace(/^(دانلود فیلم|دانلود سریال)\s+/i, "");

      return title.includes(query) || cleanedTitle.includes(query);
    });

    return results.slice(0, 5);
  }, [searchQuery, allMovies]); // 🎯 allMovies اضافه شد

  // Handle search result click
  const handleResultClick = (slug) => {
    setDesktopSearchOpen(false);
    setDesktopSearchQuery("");
    setIsSearchOpen(false);
    setSearchQuery("");
    window.location.href = `/${slug}`;
  };

  // Get genre display text from movie
  const getGenreText = (movie) => {
    if (movie.genreOne && movie.genreTwo) {
      return `${movie.genreOne} / ${movie.genreTwo}`;
    }
    return movie.genreOne || movie.genre || movie.genreTwo || "نامشخص";
  };

  // Get year from movie (if available)
  const getYear = (movie) => {
    if (movie.year) return movie.year;
    const yearMatch = movie.title?.match(/\d{4}/);
    return yearMatch ? yearMatch[0] : "";
  };

  // Navigation links data
  const navLinks = [
    { name: "خانه", href: "/" },
    { name: "فیلم ها", href: "/movies" },
    { name: "درباره ما", href: "/about-us" },
    { name: "ورود / ثبت نام", href: "/login" },
    { name: "اخبار سینما", href: "/news" },
    { name: "مقالات", href: "/articles" },
    { name: "فیلم سریال های برتر", href: "/movies?sort=score" },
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

  return (
    <>
      <div className="relative pt-10">
        {/* Main Header - Desktop & Tablet & Mobile */}
        <div className="w-[90%] flex mx-auto">
          {/* Logo and Desktop Navigation Section */}
          <div className="flex flex-1 lg:w-[60%] md:w-auto">
            <div>
              <h1 className="text-white text-2xl lg:text-4xl font-bold">
                اسکای مووی
              </h1>
            </div>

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

          {/* Right Section */}
          <div className="flex items-center justify-end gap-3 md:gap-4">
            {/* Search Section */}
            <div className="flex items-center">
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
                                {movie.title?.replace(
                                  /^(دانلود فیلم|دانلود سریال)\s+/i,
                                  ""
                                )}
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

              {/* Mobile Search Icon */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="search-icon lg:hidden p-2 hover:bg-gray-800 rounded-full transition-all duration-200 active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-gray-300"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            {/* Auth Button */}
            <div className="text-lg">
              <Link
                href="/login"
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                ورود / ثبت نام
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-menu-button lg:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-7 text-white"
              >
                {isMobileMenuOpen ? (
                  <path
                    fillRule="evenodd"
                    d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
                    clipRule="evenodd"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search Modal */}
        {isSearchOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="text-gray-400 hover:text-white transition-colors p-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <h2 className="text-white text-xl font-bold">
                  چه فیلمی میخوای ببینی؟
                </h2>
                <div className="w-8" />
              </div>

              <div className="p-6">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="نام فیلم، سریال یا بازیگر..."
                    className="w-full bg-gray-800 text-white text-lg p-4 pr-12 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all placeholder:text-gray-500"
                    autoFocus
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>

              {searchQuery.trim() && (
                <div className="flex-1 overflow-y-auto px-6">
                  <div className="border-t border-gray-800 pt-4">
                    <p className="text-gray-400 text-sm mb-4">نتایج جستجو</p>
                    <div className="space-y-3">
                      {mobileSearchResults.length > 0 ? (
                        mobileSearchResults.map((movie) => (
                          <div
                            key={movie.id}
                            onClick={() => handleResultClick(movie.slug)}
                            className="flex items-center gap-3 p-3 hover:bg-gray-800 rounded-xl transition-colors cursor-pointer"
                          >
                            {movie.img ? (
                              <Image
                                src={movie.img}
                                alt={movie.title}
                                width={48}
                                height={64}
                                className="w-12 h-16 rounded-lg object-cover flex-shrink-0"
                              />
                            ) : (
                              <div className="w-12 h-16 bg-gray-700 rounded-lg flex-shrink-0"></div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-medium">
                                {movie.title?.replace(
                                  /^(دانلود فیلم|دانلود سریال)\s+/i,
                                  ""
                                )}
                              </p>
                              <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                                <span>{getYear(movie)}</span>
                                {getYear(movie) && <span>•</span>}
                                <span>{getGenreText(movie)}</span>
                                {movie.country && (
                                  <>
                                    <span>•</span>
                                    <span>{movie.country}</span>
                                  </>
                                )}
                              </div>
                              {movie.score && movie.score !== "*" && (
                                <p className="text-xs text-amber-400">
                                  ⭐ {movie.score}
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center text-gray-400 py-8">
                          نتیجه‌ای یافت نشد
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Desktop Category Bar */}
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
                      transform: isDropdownOpen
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

            {/* Desktop Dropdowns */}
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

        {/* Mobile Menu Drawer */}
        <div
          ref={mobileMenuRef}
          className={`lg:hidden fixed top-0 right-0 h-full w-80 bg-gray-900 shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ top: 0, right: 0 }}
        >
          <div className="p-6 pt-10 overflow-y-auto h-full">
            <div className="flex justify-between items-center mb-6">
              <Link
                href="#"
                className="flex items-center gap-2 text-sm md:text-base p-2.5 md:p-3 bg-amber-400 rounded-xl text-gray-900 font-bold hover:bg-amber-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-5 md:size-6"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden sm:inline">خرید اشتراک ویژه</span>
                <span className="sm:hidden">خرید اشتراک ویژه</span>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6 text-white"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {navLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className="text-lg p-3 hover:bg-gray-800 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="border-t border-gray-700 pt-2">
                <button
                  onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
                  className="flex items-center justify-between w-full text-lg p-3 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <span>دسته بندی ها</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`size-5 text-amber-300 transition-transform duration-300 ${
                      mobileCategoriesOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileCategoriesOpen ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="pr-6 flex flex-col gap-2 mt-2">
                    {categories.map((cat, idx) => (
                      <Link
                        key={idx}
                        href={cat.href}
                        className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-2">
                <button
                  onClick={() => setMobileGenresOpen(!mobileGenresOpen)}
                  className="flex items-center justify-between w-full text-lg p-3 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <span>ژانر ها</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`size-5 text-amber-300 transition-transform duration-300 ${
                      mobileGenresOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileGenresOpen ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="pr-6 flex flex-col gap-2 mt-2">
                    {genres.map((genre, idx) => (
                      <Link
                        key={idx}
                        href={genre.href}
                        className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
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

        {isMobileMenuOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>
    </>
  );
}

export default Header;
