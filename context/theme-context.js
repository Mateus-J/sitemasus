"use client";
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const themes = {
    group: { primary: "#0E65A7", secondary: "#0E65A7", tertiary: "#073762", light: "#F4FAFF", dark: "#02010A" },
    store: { primary: "#623A9E", secondary: "#623A9E", tertiary: "#2E1C4A", light: "#F4FAFF", dark: "#02010A" },
    tech: { primary: "#00A896", secondary: "#00A896", tertiary: "#007A6E", light: "#F4FAFF", dark: "#02010A" },
    invest: { primary: "#476CFF", secondary: "#476CFF", tertiary: "#7692FF", light: "#F4FAFF", dark: "#02010A" },
  };

  const segmentInfo = {
    group: {
      name: "Masus Group",
      tagline: "Soluções que conectam ideias, tecnologia e IA",
      description:
        "A Masus Group é um grupo empresarial que reúne soluções estratégicas em design, tecnologia, manutenção de computadores e e-commerce. Atuamos com foco em inovação, qualidade e eficiência, oferecendo serviços integrados que atendem tanto pessoas quanto empresas, sempre com o objetivo de simplificar processos e gerar resultados reais.",
      points: [
        {
          title: "Soluções Integradas",
          description:
            "A Masus Group oferece um ecossistema completo de serviços, unindo design criativo, tecnologia, manutenção de computadores e loja online em um só lugar."
        },
        {
          title: "Inovação e Tecnologia",
          description:
            "Aplicamos tecnologia moderna e práticas inovadoras para desenvolver soluções eficientes, funcionais e alinhadas às necessidades do mercado."
        },
        {
          title: "Confiança e Qualidade",
          description:
            "Prezamos pela excelência em cada etapa, garantindo segurança, transparência e alto padrão de qualidade em todos os serviços prestados."
        },
        {
          title: "Foco em Resultados",
          description:
            "Nosso compromisso é gerar valor real, entregando soluções que resolvem problemas, impulsionam negócios e facilitam o dia a dia dos nossos clientes."
        }
      ]
    },
    store: {
      name: "Masus Store",
      tagline: "Sua Loja Online",
      description:
        "A Masus Store é a sua loja online de confiança, oferecendo uma experiência de compra prática, segura e personalizada. Com uma curadoria de produtos de alta qualidade, buscamos transformar a maneira como você compra, proporcionando praticidade, confiança e preços competitivos em um ambiente digital fácil de navegar.",
      points: [
        {
          title: "Variedade de Produtos",
          description:
            "Em nossa loja, você encontra uma ampla gama de produtos cuidadosamente selecionados, desde eletrônicos, acessórios, até itens de tecnologia e inovação — tudo em um só lugar."
        },
        {
          title: "Compra Segura e Rápida",
          description:
            "Garantimos uma experiência de compra rápida e segura, com processo de pagamento simplificado e entrega eficiente, para que você receba o que precisa no conforto da sua casa."
        },
        {
          title: "Atendimento ao Cliente de Excelência",
          description:
            "Nossa equipe está sempre pronta para oferecer suporte e assistência personalizada, ajudando você a escolher o produto ideal e resolvendo qualquer dúvida ou problema que possa surgir."
        },
        {
          title: "Preços Competitivos e Ofertas Especiais",
          description:
            "Oferecemos produtos com preços acessíveis e promoções exclusivas, para que você aproveite as melhores oportunidades e economize enquanto compra com qualidade."
        }
      ]
    },
    tech: {
      name: "Masus Tech",
      tagline: "Tudo para seu Computador",
      description:
        "A Masus Tech é especializada em soluções completas para computadores, atendendo desde usuários domésticos até empresas. Oferecemos serviços e produtos com foco em desempenho, segurança e confiabilidade, garantindo que sua tecnologia funcione sempre no melhor nível.",
      points: [
        {
          title: "Manutenção e Suporte Técnico",
          description:
            "Realizamos manutenção preventiva e corretiva, formatação, upgrades e diagnóstico completo, garantindo mais desempenho e vida útil para seu computador."
        },
        {
          title: "Peças, Acessórios e Soluções",
          description:
            "Trabalhamos com peças, periféricos e soluções tecnológicas de qualidade, oferecendo tudo o que você precisa para montar, melhorar ou manter seu computador."
        },
        {
          title: "Atendimento Especializado",
          description:
            "Contamos com profissionais qualificados, prontos para oferecer um atendimento transparente, ágil e focado na real necessidade de cada cliente."
        },
        {
          title: "Desempenho, Segurança e Confiabilidade",
          description:
            "Nosso compromisso é entregar soluções que tragam mais velocidade, segurança dos dados e tranquilidade no uso diário da tecnologia."
        }
      ]
    },
    invest: {
      name: "Masus Invest",
      tagline: "Inteligência para multiplicar resultados",
      description:
        "A Masus Invest é focada em ajudar pessoas a fazerem o dinheiro render mais, por meio de estratégias inteligentes, planejamento financeiro e decisões bem fundamentadas. Atuamos com responsabilidade, visão de longo prazo e foco em resultados consistentes.",
      points: [
        {
          title: "Planejamento Financeiro Inteligente",
          description:
            "Desenvolvemos estratégias personalizadas para organizar, proteger e potencializar o capital, sempre respeitando os objetivos e o perfil de cada cliente."
        },
        {
          title: "Análise e Estratégia de Investimentos",
          description:
            "Utilizamos análise criteriosa e visão estratégica para identificar oportunidades que buscam crescimento sustentável e melhor aproveitamento dos recursos."
        },
        {
          title: "Transparência e Confiança",
          description:
            "Trabalhamos com clareza em cada decisão, oferecendo informações objetivas e acompanhamento contínuo para que o cliente tenha segurança em suas escolhas."
        },
        {
          title: "Foco em Resultados Consistentes",
          description:
            "Nosso objetivo é gerar crescimento real ao longo do tempo, priorizando decisões responsáveis que buscam multiplicar resultados com equilíbrio e inteligência."
        }
      ]
    }
  };

  const backgroundImages = {
    group: "/images/home.jpg",
    store: "/images/store.jpg",
    tech: "/images/tech.jpg",
    invest: "/images/invest.jpg"
  };

  const [currentSegment, setCurrentSegment] = useState("group");

  const theme = {
    ...themes[currentSegment],
    background: themes[currentSegment].light,
    text: themes[currentSegment].dark,
    primary: themes[currentSegment].primary,
    secondary: themes[currentSegment].secondary,
    tertiary: themes[currentSegment].tertiary,
    light: themes[currentSegment].light,
    dark: themes[currentSegment].dark
  };

  return (
    <ThemeContext.Provider
      value={{
        currentSegment,
        setCurrentSegment,
        themes,
        segmentInfo,
        backgroundImages,
        theme,
        segmentData: { ...segmentInfo[currentSegment], image: backgroundImages[currentSegment] }
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
