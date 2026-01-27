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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-md overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div
            className="cursor-pointer mr-1"
            onClick={() => handleNavClick("home")}
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500 tracking-widest">
              SYNTIARO
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <button
                  onClick={() =>
                    link.hasDropdown
                      ? setIsProductDropdownOpen(!isProductDropdownOpen)
                      : handleNavClick(link.page)
                  }
                  className="px-4 py-2 rounded-lg font-medium flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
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
                  <div className="absolute left-0 mt-2 w-44 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
                    {productDropdownItems.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleNavClick(item.page)}
                        className="block w-full text-left px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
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
              className="px-4 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Login
            </button>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1.5 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden w-full overflow-x-hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-3 py-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <button
                  onClick={() =>
                    link.hasDropdown
                      ? setIsProductDropdownOpen(!isProductDropdownOpen)
                      : handleNavClick(link.page)
                  }
                  className="flex items-center justify-between w-full px-3 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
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
                        className="block w-full text-left px-3 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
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
              className="block w-full text-left px-3 py-2 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Login
            </button>

            {/* Theme Toggle inside mobile menu */}
            <div className="px-3 py-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
