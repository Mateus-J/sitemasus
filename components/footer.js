"use client";

import { useTheme } from "@/context/theme-context";
import { useEffect, useState } from "react";

export default function Footer() {
  const { currentSegment, themes } = useTheme();
  const theme = themes[currentSegment];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <footer
      className="w-full py-8 px-4 sm:px-6 lg:px-8 mt-20 border-t transition-all duration-700"
      style={{
        backgroundColor: theme.primary,
        color: theme.light,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        {/* Direitos autorais */}
        <p className="text-sm">
          &copy; {new Date().getFullYear()} MASUS Group. Todos os direitos reservados.
        </p>

        {/* Feito com ❤️ por Masus Group */}
        <p className="text-sm flex items-center justify-center sm:justify-start gap-1">
          Feito com{" "}
          <span
            style={{ color: theme.light }}
            className="font-bold animate-pulse"
          >
            ❤️
          </span>{" "}
          por Masus Group
        </p>
      </div>
    </footer>
  );
}
