"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setIsMenuOpen((p) => !p);
  const closeMenu = () => setIsMenuOpen(false);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const pathname = usePathname();
  if (pathname === "/assignmentPage" ) {
    return null;
  }

  return (
    <>
      <header className={`sticky top-0 z-50 transition-transform duration-300 ease-in-out hidden md:block ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}>
        <nav className="mx-auto flex items-center justify-between px-10 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleMenu}
              className="relative flex h-10 w-10 items-center justify-center md:hidden "
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <span
                className={`absolute h-[1px] w-10 bg-gray-700 transition-transform duration-700 ease-in-out ${
                  isMenuOpen ? "rotate-45" : "-translate-y-2"
                }`}
              />
              <span
                className={`absolute h-[1px] w-10 mb-3 bg-gray-700 transition-transform duration-700 ease-in-out ${
                  isMenuOpen ? "-rotate-45" : "translate-y-2"
                }`}
              />
            </button>
            <div className="hidden text-2xl font-semibold  md:block">
              Lilac Template
            </div>
          </div>
          <div className="flex items-center">
            <div className="text-xl font-medium  md:hidden">
              Lilac Template
            </div>
            <div className="hidden text-xl items-center gap-8 md:flex">
              <a href="#blog" className="text-gray-700 hover:text-gray-400">
                Blog
              </a>
              <a href="#contact" className="text-gray-700 hover:text-gray-400">
                Contact
              </a>
            </div>
          </div>
        </nav>
      </header>
      <header className={`sticky top-0 z-50 transition-transform duration-300 ease-in-out md:hidden ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-10 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleMenu}
              className="relative flex h-10 w-10 items-center justify-center md:hidden "
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <span
                className={`absolute h-[1px] w-10 bg-gray-700 transition-transform duration-700 ease-in-out ${
                  isMenuOpen ? "rotate-45" : "-translate-y-2"
                }`}
              />
              <span
                className={`absolute h-[1px] w-10 mb-3 bg-gray-700 transition-transform duration-700 ease-in-out ${
                  isMenuOpen ? "-rotate-45" : "translate-y-2"
                }`}
              />
            </button>
            <div className="hidden text-2xl font-semibold md:block">
              Lilac Template
            </div>
          </div>
          <div className="flex items-center">
            <div className="text-xl font-medium md:hidden">
              Lilac Template
            </div>
            <div className="hidden text-xl items-center gap-8 md:flex">
              <a href="#blog" className="text-gray-700 hover:text-gray-400">
                Blog
              </a>
              <a href="#contact" className="text-gray-700 hover:text-gray-400">
                Contact
              </a>
            </div>
          </div>
        </nav>
      </header>
      <div
        className={`fixed inset-0 z-[60] bg-white transition-opacity duration-200 md:hidden ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="sticky top-0  bg-[#fbf6f1]">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <button
              onClick={toggleMenu}
              className="relative flex h-10 w-10 items-center justify-center text-gray-700 hover:text-gray-400 ml-4"
              aria-label="Close menu"
            >
              <span className="absolute h-[1px] w-8 rotate-45 bg-gray-700 transition-transform duration-2000 ease-in-out" />
              <span className="absolute h-[1px] w-8 -rotate-45 bg-gray-700 transition-transform duration-2000 ease-in-out" />
            </button>
            <div className="text-xl font-medium ">
              Lilac Template
            </div>
          </nav>
        </div>
        <div className="flex h-[calc(100vh-72px)] bg-[#fbf6f1] items-center justify-center overflow-hidden">
          <div
            className={`flex flex-col items-center gap-10 text-center transition-transform duration-500 ease-out ${
              isMenuOpen ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <a
              href="#blog"
              onClick={closeMenu}
              className="text-5xl font-medium  hover:opacity-70 transition-opacity ease-in-out duration-200"
            >
              Blog
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="text-5xl font-medium  hover:opacity-70 transition-opacity ease-in-out duration-200"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
