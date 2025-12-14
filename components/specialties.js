"use client";

import { useTheme } from "@/context/theme-context";
import { PenTool, Code, Cpu, Headphones } from "lucide-react";
import { useEffect, useState } from "react";

export default function Specialties() {
  const { currentSegment, themes } = useTheme();
  const theme = themes[currentSegment];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const specialties = [
    {
      title: "Design Criativo",
      icon: PenTool,
      description:
        "Criação de identidade visual, layouts modernos e soluções gráficas que encantam e comunicam sua marca."
    },
    {
      title: "Desenvolvimento de Sistemas",
      icon: Code,
      description:
        "Desenvolvemos sistemas web e mobile robustos, escaláveis e alinhados às necessidades do seu negócio."
    },
    {
      title: "Infraestrutura",
      icon: Cpu,
      description:
        "Manutenção de computadores, montagem de equipamentos e suporte a hardware, garantindo desempenho confiável."
    },
    {
      title: "Suporte Técnico",
      icon: Headphones,
      description:
        "Atendimento especializado e suporte técnico eficiente, garantindo a operação contínua de sistemas."
    }
  ];

  return (
    <section
      id="especialidades"
      className="w-full py-56 px-4 sm:px-6 lg:px-8 transition-all duration-700"
      style={{
        backgroundColor: theme.light,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)"
      }}
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2
          className="text-3xl sm:text-4xl font-bold"
          style={{ color: theme.primary }}
        >
          Especialidades
        </h2>
        <p
          className="mt-4 text-sm sm:text-base max-w-2xl mx-auto"
          style={{ color: theme.dark }}
        >
          Conheça nossas principais áreas de atuação e como podemos impulsionar sua empresa.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6">
        {specialties.map((spec, index) => {
          const Icon = spec.icon;
          return (
            <div
              key={index}
              className="flex flex-col items-center p-6 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
              style={{
                backgroundColor: theme.primary,
                color: theme.light,
                width: "340px",    // largura maior
                minHeight: "260px", // altura maior
                justifyContent: "flex-start",
                paddingTop: "50px", // empurra título e conteúdo para baixo
              }}
            >
              <Icon size={36} className="mb-4" />
              <h3 className="text-lg font-bold mb-2">{spec.title}</h3>
              <p className="text-sm text-center">{spec.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
