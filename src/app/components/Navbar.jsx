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

  const isProductPageActive = currentPage === "product" || currentPage === "pos" || currentPage === "lms";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow-lg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick("home")}>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-cyan-500" style={{ letterSpacing: '0.1em' }}>
              SYNTIARO
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <button
                  onClick={() => {
                    if (link.hasDropdown) {
                      setIsProductDropdownOpen(!isProductDropdownOpen);
                    } else {
                      handleNavClick(link.page);
                    }
                  }}
                  className="px-4 py-2 rounded-lg transition-all duration-300 font-medium flex items-center gap-1 text-gray-700 dark:text-gray-200"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isProductDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>
                {link.hasDropdown && isProductDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-xl rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {productDropdownItems.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleNavClick(item.page)}
                        className="block w-full text-left px-4 py-3 transition-all duration-300 font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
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
              className="px-4 py-2 rounded-lg transition-all duration-300 font-medium text-gray-700 dark:text-gray-200"
              aria-label="Login"
            >
              Login
            </button>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <button
                  onClick={() => {
                    if (link.hasDropdown) {
                      setIsProductDropdownOpen(!isProductDropdownOpen);
                    } else {
                      handleNavClick(link.page);
                    }
                  }}
                  className="flex items-center justify-between w-full text-left px-3 py-2 rounded-lg transition-all duration-300 font-medium text-gray-700 dark:text-gray-200"
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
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
                        className="block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 font-medium text-gray-700 dark:text-gray-200"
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
              className="block w-full text-left px-3 py-2 rounded-lg transition-all duration-300 font-medium text-gray-700 dark:text-gray-200"
              aria-label="Login"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
