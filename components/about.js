"use client";

import { useTheme } from "@/context/theme-context";

export default function About() {
  const { currentSegment, setCurrentSegment, themes, segmentInfo } = useTheme();
  const theme = themes[currentSegment];
  const segmentData = segmentInfo[currentSegment];

  const segments = ["group", "store", "tech", "invest"];
  const segmentNames = {
    group: "Masus Group",
    store: "Masus Store",
    tech: "Masus Tech",
    invest: "Masus Invest",
  };

  return (
    <section
      id="sobre"
      className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-500"
      style={{ backgroundColor: theme.light }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <h2
          className="text-3xl sm:text-4xl font-bold mb-12 text-center animate-fade-in-up"
          style={{ color: theme.primary }}
        >
          Sobre {segmentNames[currentSegment]}
        </h2>

        {/* Botões de segmento */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {segments.map((seg) => (
            <button
              key={seg}
              onClick={() => setCurrentSegment(seg)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                currentSegment === seg ? "text-white shadow-lg scale-105" : "border-2"
              }`}
              style={{
                backgroundColor: currentSegment === seg ? theme.primary : "transparent",
                borderColor: currentSegment === seg ? theme.primary : theme.secondary,
                color: currentSegment === seg ? "white" : theme.primary,
              }}
            >
              {segmentNames[seg]}
            </button>
          ))}
        </div>

        {/* Conteúdo */}
        <div
          className="rounded-lg p-8 sm:p-12 max-w-4xl mx-auto animate-fade-in-up bg-white transition-colors duration-500"
          style={{ borderLeft: `4px solid ${theme.primary}` }}
        >
          <p className="text-lg mb-8 leading-relaxed" style={{ color: theme.dark }}>
            {segmentData.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {segmentData.points.map((point, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold mb-2" style={{ color: theme.primary }}>
                  {point.title}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: theme.dark }}>
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
