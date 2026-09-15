import { useState } from "react";
import { MoreVertical, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", page: "home" },
    { name: "About Us", page: "about" },
    { name: "Innovation", page: "innovation" },
    { name: "Services", page: "services" },
    { name: "Marketing", page: "marketing" },
    { name: "Career", page: "career" },
  ];

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50
                    bg-white/80 dark:bg-gray-900/80
                    backdrop-blur-md shadow-lg">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div
            className="cursor-pointer"
            onClick={() => handleNavClick("home")}
          >
            <h1
              className="text-3xl font-bold text-transparent bg-clip-text
                         bg-gradient-to-r from-teal-500 to-cyan-500"
              style={{ letterSpacing: "0.1em" }}
            >
              SYNTIARO
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.page)}
                className="px-4 py-2 rounded-lg font-medium
                           flex items-center gap-1
                           text-gray-700 dark:text-gray-200
                           hover:bg-gray-100 dark:hover:bg-gray-800
                           transition"
              >
                {link.name}
              </button>
            ))}

            <button
              onClick={() => handleNavClick("login")}
              className="px-4 py-2 rounded-lg font-medium
                         text-gray-700 dark:text-gray-200
                         hover:bg-gray-100 dark:hover:bg-gray-800
                         transition"
            >
              Login
            </button>

            <ThemeToggle />
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg
                         text-gray-700 dark:text-gray-200
                         hover:bg-gray-100 dark:hover:bg-gray-800
                         transition"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <MoreVertical className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-gray-900/95
                        backdrop-blur-md
                        border-t border-gray-200 dark:border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.page)}
                className="block w-full text-left px-3 py-2
                           rounded-lg font-medium
                           text-gray-700 dark:text-gray-200
                           hover:bg-gray-100 dark:hover:bg-gray-800
                           transition"
              >
                {link.name}
              </button>
            ))}

            <button
              onClick={() => handleNavClick("login")}
              className="block w-full text-left px-3 py-2
                         rounded-lg font-medium
                         text-gray-700 dark:text-gray-200
                         hover:bg-gray-100 dark:hover:bg-gray-800
                         transition"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
