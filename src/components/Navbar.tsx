"use client";

import { useState, useEffect } from "react";
import { Button } from "@/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Logo from "../../public/Logo-Img.png";

const navigation = [
  { name: "Home", id: "hero" },
  { name: "Features", id: "features" },
  { name: "Experience", id: "experience" },
  { name: "Gallery", id: "gallery" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Scroll listener for background and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Update active section
      navigation.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(item.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <div className="container mx-auto px-2 max-w-8xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection("hero")}>
            <div className="relative">
              <Image
                src={Logo}
                alt="Portfolio Logo"
                className="w-16 h-16 sm:h-20 sm:w-20 lg:h-30 lg:w-30 rounded-full"
                height={100}
                width={100}
              />
            </div>
            <div className="hidden sm:block ml-2">
              <h1 className="text-xl font-bold text-gray-900">Lesia Yakhnenko</h1>
              <p className="text-xs text-emerald-700 font-medium">Psychotherapist & Neuropsychologist</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors duration-150 font-medium text-lg ${
                  activeSection === item.id ? "text-emerald-700" : "text-gray-700 hover:text-emerald-700"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-900"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-6 space-y-3 bg-white rounded-lg mt-2 border border-gray-200">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-md transition-colors duration-150 text-lg font-medium ${
                    activeSection === item.id
                      ? "text-emerald-700 bg-emerald-50"
                      : "text-gray-700 hover:text-emerald-700 hover:bg-emerald-50"
                  }`}
                >
                  {item.name}
                </button>
              ))}

              <div className="pt-4">
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white w-full text-lg font-semibold py-3"
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
