"use client";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Contact } from "@/components/Contact";
import { Faq, Plans, Problem, Process, Services, Why } from "@/components/Sections";
import { Footer } from "@/components/Footer";
import { Experience3D } from "@/components/Experience3D";

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="skip">Ir para o conteúdo</a>
      <Experience3D />
      <Header />
      <main id="conteudo" className="relative z-10">
        <Hero />
        <Problem />
        <Services />
        <BeforeAfter />
        <Process />
        <Plans />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
