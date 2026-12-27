"use client";
import { ArrowDown, MessageCircle } from "lucide-react";
import { MiniSite } from "./MiniSite";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="h1">Seu site precisa acompanhar a evolução da sua empresa.</h1>
          <p className="lead">Transformamos sites ultrapassados em experiências digitais modernas, profissionais e preparadas para destacar sua empresa no mercado.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contato" className="btn btn-red"><MessageCircle size={18} aria-hidden /> Solicitar avaliação gratuita</a>
            <a href="#servicos" className="btn btn-line">Conhecer nossos serviços <ArrowDown size={18} aria-hidden /></a>
          </div>
        </div>
        {/* No modo 3D a cena ocupa exatamente este espaço; a composição em CSS é o modo normal e o plano B. */}
        <div id="device-slot" className="device-slot" role="img" aria-label="Computador e celular exibindo um site moderno (ilustração)">
          <div className="flat-devices" aria-hidden>
            <div className="laptop"><div className="screen"><MiniSite /></div></div>
            <div className="phone"><MiniSite mobile /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
