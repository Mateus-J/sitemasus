"use client";

import { useTheme } from "@/context/theme-context";
import { Phone, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { currentSegment, themes } = useTheme();
  const theme = themes[currentSegment];
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message) return;
    alert(`Mensagem enviada: ${message}`);
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="w-full py-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: theme.light }}
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2
          className="text-3xl sm:text-4xl font-bold"
          style={{ color: theme.primary }}
        >
          Contato
        </h2>
        <p
          className="mt-4 text-sm sm:text-base max-w-2xl mx-auto"
          style={{ color: theme.dark }}
        >
          Entre em contato conosco através das redes sociais ou envie sua mensagem diretamente pelo formulário abaixo.
        </p>
      </div>

      {/* Ícones centralizados acima do formulário */}
      <div className="flex justify-center gap-6 mb-8">
        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full shadow-lg transition-transform hover:scale-110"
          style={{ backgroundColor: theme.primary, color: theme.light }}
        >
          <Phone size={28} />
        </a>
        <a
          href="https://instagram.com/seuusuario"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full shadow-lg transition-transform hover:scale-110"
          style={{ backgroundColor: theme.primary, color: theme.light }}
        >
          <Instagram size={28} />
        </a>
        <a
          href="https://facebook.com/seuusuario"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full shadow-lg transition-transform hover:scale-110"
          style={{ backgroundColor: theme.primary, color: theme.light }}
        >
          <Facebook size={28} />
        </a>
      </div>

      {/* Formulário abaixo */}
      <div className="max-w-xl mx-auto">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escreva sua mensagem aqui..."
            className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            rows={5}
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg text-white font-bold transition-all hover:scale-105 mx-auto"
            style={{ backgroundColor: theme.primary }}
          >
            Fale Conosco
          </button>
        </form>
      </div>
    </section>
  );
}
