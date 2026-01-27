import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);

  const navLinks = [
    { name: "Home", page: "home" },
    { name: "About Us", page: "about" },
    { name: "Product", page: "product", hasDropdown: true },
    { name: "Innovation", page: "innovation" },
    { name: "Services", page: "services" },
    { name: "Career", page: "career" },
  ];

  const productDropdownItems = [
    { name: "POS", page: "pos" },
    { name: "LMS", page: "lms" },
  ];

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    setIsProductDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div
            className="cursor-pointer"
            onClick={() => handleNavClick("home")}
          >
            <h1
              className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500"
              style={{ letterSpacing: "0.1em" }}
            >
              SYNTIARO
            </h1>
          </div>

          {/* DESKTOP & TABLET NAV */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <button
                  onClick={() =>
                    link.hasDropdown
                      ? setIsProductDropdownOpen(!isProductDropdownOpen)
                      : handleNavClick(link.page)
                  }
                  className="px-3 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-1"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isProductDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {/* Dropdown */}
                {link.hasDropdown && isProductDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-44 rounded-lg bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700">
                    {productDropdownItems.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleNavClick(item.page)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Login */}
            <button
              onClick={() => handleNavClick("login")}
              className="px-3 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Login
            </button>

            {/* Theme Toggle (smaller & aligned) */}
            <div className="ml-2 scale-90">
              <ThemeToggle />
            </div>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex md:hidden items-center gap-2">
            <div className="scale-90">
              <ThemeToggle />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-3 py-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <button
                  onClick={() =>
                    link.hasDropdown
                      ? setIsProductDropdownOpen(!isProductDropdownOpen)
                      : handleNavClick(link.page)
                  }
                  className="w-full flex justify-between items-center px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isProductDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {link.hasDropdown && isProductDropdownOpen && (
                  <div className="ml-4 mt-1 space-y-1">
                    {productDropdownItems.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleNavClick(item.page)}
                        className="block w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={() => handleNavClick("login")}
              className="w-full text-left px-3 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
