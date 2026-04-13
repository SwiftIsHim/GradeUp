import { useState } from "react";
import type { Page } from "../App";

interface NavbarProps {
  currentPage: Page;
  navigate: (page: Page) => void;
}

const links: { label: string; page: Page }[] = [
  { label: "Home", page: "home" },
  { label: "About", page: "about" },
  { label: "Privacy", page: "privacy" },
  { label: "Delete Account", page: "delete-account" },
];

export default function Navbar({ currentPage, navigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    navigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-stone-100">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav("home")}
          className="flex items-center gap-2 group"
        >
          {/* Replace this SVG with your logo */}
          <span className="w-7 h-7 rounded-lg bg-stone-900 flex items-center justify-center">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="6" height="6" rx="1" fill="white" />
              <rect
                x="8"
                width="6"
                height="6"
                rx="1"
                fill="white"
                opacity="0.5"
              />
              <rect
                y="8"
                width="6"
                height="6"
                rx="1"
                fill="white"
                opacity="0.5"
              />
              <rect x="8" y="8" width="6" height="6" rx="1" fill="white" />
            </svg>
          </span>
          <span className="font-semibold text-stone-900 tracking-tight text-lg group-hover:opacity-70 transition-opacity">
            Grade up
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                currentPage === page
                  ? "bg-stone-100 text-stone-900"
                  : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"
              }`}
            >
              {label}
            </button>
          ))}
          <a
            href="#"
            className="ml-4 px-4 py-2 rounded-lg bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            Get Started
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-stone-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <>
                <line
                  x1="4"
                  y1="4"
                  x2="16"
                  y2="16"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="16"
                  y1="4"
                  x2="4"
                  y2="16"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <line
                  x1="3"
                  y1="6"
                  x2="17"
                  y2="6"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="3"
                  y1="10"
                  x2="17"
                  y2="10"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="3"
                  y1="14"
                  x2="17"
                  y2="14"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-6 py-4 flex flex-col gap-1">
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                currentPage === page
                  ? "bg-stone-100 text-stone-900"
                  : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"
              }`}
            >
              {label}
            </button>
          ))}
          <a
            href="#"
            className="mt-2 px-4 py-2.5 rounded-lg bg-stone-900 text-white text-sm font-medium text-center hover:bg-stone-700 transition-colors"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
