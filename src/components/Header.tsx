"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MenuIcon, XIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { INSURANCE_TYPES } from "@/lib/constants";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md"
          : "bg-white dark:bg-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="text-2xl sm:text-3xl font-bold text-teal-600 dark:text-teal-400 tracking-tight">
              Policygenius
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {INSURANCE_TYPES.map((type) => (
              <Link
                key={type.id}
                href={`/insurance/${type.id}`}
                className="text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors"
              >
                {type.id.charAt(0).toUpperCase() + type.id.slice(1)}
              </Link>
            ))}
            <Link
              href="/contact"
              className="text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
            <Button size="sm">Get a Quote</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <XIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            ) : (
              <MenuIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 py-6 space-y-4">
          {INSURANCE_TYPES.map((type, index) => (
            <div
              key={type.id}
              className="animate-slide-in-right"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link
                href={`/insurance/${type.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {type.name}
              </Link>
            </div>
          ))}
          <div
            className="animate-slide-in-right"
            style={{ animationDelay: "200ms" }}
          >
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block py-3 text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              Contact
            </Link>
          </div>
          <div className="pt-4 space-y-3">
            <Button variant="outline" className="w-full">
              Sign in
            </Button>
            <Button className="w-full">Get a Quote</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
