"use client";

import Image from "next/image";
import { useTheme } from "@/context/theme-context";

export default function Hero() {
  const { segmentData, theme } = useTheme();

  if (!segmentData) return null;

  return (
    <section
      id="home"
      style={{ backgroundColor: theme.light, color: theme.dark }}
      className="w-full min-h-screen flex items-center justify-center px-6 py-20 transition-colors duration-500 relative text-center"
    >
      {/* Overlay escura */}
      <div className="absolute inset-0">
        <Image
          src={segmentData.image}
          alt={segmentData.name}
          fill
          className="object-cover w-full h-full brightness-90 contrast-110"
          priority
        />
        <div className="absolute inset-0 bg-black/80 backdrop-blur-[0.5px]"></div>
      </div>

      {/* Conteúdo centralizado */}
      <div className="relative z-10 max-w-7xl flex flex-col items-center gap-6">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight" style={{ color: theme.primary }}>
          {segmentData.name}
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mt-2" style={{ color: theme.secondary }}>
          {segmentData.tagline}
        </h2>
        <p className="text-base md:text-lg max-w-3xl mt-4" style={{ color: theme.light }}>
          {segmentData.description}
        </p>
      </div>
    </section>
  );
}
