/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Dumbbell, Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme from local storage or system preference - defaulting to dark mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("pulsefit-theme");
    if (savedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      // Set to dark by default if not set or if saved as dark
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("pulsefit-theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("pulsefit-theme", "dark");
      setIsDarkMode(true);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "classes", label: "Classes & Programs" },
    { id: "shop", label: "Shop" },
    { id: "plans", label: "Plans" },
    { id: "trainers", label: "Trainers" },
    { id: "gallery", label: "Gallery" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavItemClick = (navId: string) => {
    setActiveTab(navId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/95 transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <button
          onClick={() => handleNavItemClick("home")}
          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none group"
          id="btn-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-orange-500 group-hover:scale-105 duration-350 shadow-[0_0_15px_rgba(234,88,12,0.15)] group-hover:shadow-[0_0_20px_rgba(234,88,12,0.30)]">
            <span className="font-display font-black text-xs tracking-tighter text-white select-none bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              IH
            </span>
            <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-lime-500 border-2 border-white dark:border-zinc-950 flex items-center justify-center">
              <span className="block h-1 w-1 rounded-full bg-white animate-ping" />
            </div>
          </div>
          <div>
            <span className="font-display text-lg font-black tracking-tight text-zinc-900 dark:text-white sm:text-xl uppercase flex items-center gap-1 leading-none">
              IRON<span className="text-orange-600">HUB</span>
            </span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-lime-600 dark:text-lime-400 font-mono mt-0.5">
              PREMIUM PERFORMANCE LAB
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavItemClick(item.id)}
                className={`px-3 py-2 text-sm font-black rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-orange-500 text-white dark:bg-orange-600 dark:text-white shadow-md shadow-orange-600/20"
                    : "text-zinc-900 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-300 transition-all cursor-pointer"
            title="Toggle theme mode"
            id="btn-theme-toggle"
          >
            {isDarkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* CTA Join Button */}
          <button
            onClick={() => handleNavItemClick("plans")}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-red-600 px-5 text-sm font-semibold text-white shadow-md shadow-orange-600/15 hover:shadow-orange-600/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            id="btn-header-join"
          >
            Join Now
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 xl:hidden dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-300 cursor-pointer"
            id="btn-mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="xl:hidden border-t border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-950 shadow-xl overflow-hidden"
          >
            <div className="space-y-1.5 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavItemClick(item.id)}
                    className={`block w-full text-left px-4 py-3 text-base font-bold rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? "bg-orange-500/10 text-orange-600 dark:bg-zinc-900 dark:text-orange-500"
                        : "text-zinc-900 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900/50 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  onClick={() => handleNavItemClick("plans")}
                  className="flex w-full h-11 items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-red-600 text-sm font-semibold text-white shadow-md shadow-orange-600/15 hover:shadow-orange-600/30 transition-all cursor-pointer"
                  id="btn-mobile-join"
                >
                  Join IRON HUB Group
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
