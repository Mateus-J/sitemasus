"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/theme-context";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme } = useTheme();

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Especialidades", id: "especialidades" },
    { label: "Sobre", id: "sobre" },
    { label: "Contato", id: "contact" },
  ];

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        backgroundColor: theme.primary,
        borderBottomColor: theme.primary, // define a cor da borda igual à primary
      }}
      className="fixed top-0 left-0 w-full z-50 border-b transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => handleScroll("home")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <Image
            src="/images/masus-logo.png"
            alt="MASUS Group"
            width={150}
            height={36}
            priority
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              style={{ color: theme.light, fontWeight: "500" }}
              className="text-sm transition-all duration-300 hover:text-gray-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
          style={{ color: theme.light }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          maxHeight: mobileMenuOpen ? "24rem" : "0",
          opacity: mobileMenuOpen ? 1 : 0,
          backgroundColor: theme.primary,
          transition: "all 0.3s ease",
        }}
        className="md:hidden overflow-hidden"
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              style={{ color: theme.light, fontWeight: "500" }}
              className="text-left transition-colors duration-300 hover:text-gray-200"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
