import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { scrollToSection } from "../utils/navigation";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  // Detect scroll to change navbar background and track active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -40% 0px', // Adjusted to trigger when section reaches near top
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#use-cases", label: "Use Cases" },
    { href: "#features", label: "Features" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#pricing", label: "Pricing" },
    { href: "#contact", label: "Contact" },
  ];

  const handleScrollToSection = (href: string) => {
    setActiveLink(href);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      // Give the menu a moment to start closing before scrolling
      setTimeout(() => {
        scrollToSection(href);
      }, 100);
    } else {
      scrollToSection(href);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 w-full"
      >
        <motion.div
          className={`transition-all duration-300 rounded-2xl border px-6 flex items-center justify-between h-16 mx-auto w-[90%] max-w-7xl top-4
            bg-white/70 backdrop-blur-xl border-white/20 shadow-2xl shadow-black/10`}
        >
          <div className="w-full h-16 flex items-center justify-between">
            {/* Logo Section */}
            <motion.div
              className="flex items-center space-x-2 relative cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => handleScrollToSection("#home")}
            >
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-md" />
                <div className="relative bg-white rounded-xl p-1.5 shadow-sm">
                  <img
                    src="/icons/logo.png"
                    alt="InstaXbot Logo"
                    className="w-8 h-8 object-contain"
                  />
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-xl font-black text-gray-900 tracking-tight">INSTA</span>
                <span className="text-xl font-bold text-[#ea580c] tracking-tight ml-0.5">XBOT</span>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <div className="flex items-center space-x-0.5 xl:space-x-1 mr-2 xl:mr-4">
                {navLinks.map(({ href, label }) => (
                  <motion.a
                    key={href}
                    onClick={() => handleScrollToSection(href)}
                    className={`relative px-2 xl:px-3 py-1.5 text-xs xl:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap
                      ${activeLink === href
                        ? "text-orange-600 bg-orange-50/50"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    whileHover={{ y: -1 }}
                  >
                    {label}
                    {activeLink === href && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-orange-500 to-red-600 rounded-full"
                      />
                    )}
                  </motion.a>
                ))}
              </div>

              {/* Login & Sign Up Buttons */}
              <div className="flex items-center space-x-2 border-l border-gray-200 lg:pl-3 xl:pl-6">
                <motion.a
                  href="https://app.instaxbot.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 xl:px-5 py-2 rounded-xl text-orange-600 font-bold text-xs xl:text-sm border-2 border-orange-600 hover:bg-orange-50 transition-all duration-300 whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </motion.a>
                <motion.a
                  href="https://app.instaxbot.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 xl:px-6 py-2 rounded-xl text-white font-bold text-xs xl:text-sm bg-gradient-to-r from-[#FF5722] to-[#D32F2F] shadow-lg shadow-orange-200/50 hover:shadow-orange-300/60 transition-all duration-300 whitespace-nowrap"
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Up
                </motion.a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2.5 rounded-xl bg-gray-50 text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-gray-100 overflow-hidden shadow-xl"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(({ href, label }) => (
                  <motion.button
                    key={href}
                    onClick={() => handleScrollToSection(href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all
                      ${activeLink === href
                        ? "bg-orange-50 text-orange-600"
                        : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    {label}
                  </motion.button>
                ))}
                <div className="grid grid-cols-2 gap-3 pt-4 px-2 pb-2">
                  <a
                    href="https://app.ciphergate.com/login"
                    className="flex justify-center items-center py-3 rounded-xl border-2 border-gray-100 text-[#334155] font-bold text-sm"
                  >
                    Login
                  </a>
                  <a
                    href="https://app.ciphergate.com/signup"
                    className="flex justify-center items-center py-3 rounded-xl bg-gradient-to-r from-[#FF5722] to-[#D32F2F] text-white font-bold text-sm shadow-lg shadow-orange-100"
                  >
                    Sign Up
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
