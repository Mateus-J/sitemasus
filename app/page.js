// app/page.jsx ou pages/index.jsx
"use client";

import { ThemeProvider, useTheme } from "@/context/theme-context";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Specialties from "@/components/specialties";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <ThemeProvider>
      <Header />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="specialties">
          <Specialties />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </ThemeProvider>
  );
}
