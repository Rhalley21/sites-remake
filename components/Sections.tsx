"use client";
import { Check, Clock, Gauge, LayoutGrid, MessageSquareOff, Plus, SearchX, Smartphone, Sparkles } from "lucide-react";
import { contact, faq, plans, problems, services, steps, strengths } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";
import { Reveal, Section, tilt } from "./ui";

const problemIcons = [Clock, LayoutGrid, Smartphone, Gauge, SearchX, MessageSquareOff, Sparkles];

export function Problem() {
  return (
    <Section id="problema" title="Seu site está transmitindo a imagem que sua empresa merece?">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map(([title, text], i) => {
          const Icon = problemIcons[i];
          return (
            <li key={title} className={i === 6 ? "sm:col-span-2" : ""}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <div className="card h-full" {...tilt}>
                  <Icon className="text-red" aria-hidden />
                  <h3 className="h3 mt-5">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="servicos" title="Transformamos sua presença digital.">
      <ol className="border-t border-white/12">
        {services.map(([title, text], i) => (
          <li key={title} className="row">
            <Reveal className="grid items-baseline gap-2 py-6 md:grid-cols-[5rem_1fr_1.3fr]">
              <span className="font-bold text-red">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h3">{title}</h3>
              <p className="text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="processo" title="Do diagnóstico à transformação.">
      <ol className="steps">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <Reveal delay={i * 0.1}>
              <span className="step-dot">{i + 1}</span>
              <h3 className="h3 mt-4">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Plans() {
  return (
    <Section id="planos" title="Escolha o nível de transformação do seu site." lead="Cada projeto tem um tamanho. O valor é apresentado depois da análise do seu site.">
      <div className="grid items-start gap-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <article className={`card ${p.featured ? "card-featured" : ""}`} {...tilt}>
              <h3 className="h2 !text-3xl">{p.name}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
              <ul className="my-7 space-y-3">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-3"><Check size={18} className="mt-1 shrink-0 text-red" aria-hidden />{item}</li>
                ))}
              </ul>
              <a className={`btn w-full ${p.featured ? "btn-red" : "btn-line"}`} href={waLink(contact.whatsapp, `Olá, G&R DEVS! Quero um orçamento do plano ${p.name}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Solicitar orçamento do plano ${p.name}`}>
                Solicitar orçamento
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Why() {
  return (
    <Section id="diferenciais" title="Mais que um site bonito. Uma presença digital profissional.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="min-w-0">
          <pre className="card code" aria-hidden {...tilt}>
            <code>
              <em>const</em> seuSite = {"{"}{"\n"}
              {"  "}responsivo: <b>true</b>,{"\n"}
              {"  "}rapido: <b>true</b>,{"\n"}
              {"  "}contato: <b>&quot;a um toque&quot;</b>,{"\n"}
              {"  "}feitoPara: <b>&quot;sua empresa&quot;</b>,{"\n"}
              {"}"};{"\n\n"}
              <em>publicar</em>(seuSite);
            </code>
          </pre>
        </Reveal>
        <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
          {strengths.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={(i % 2) * 0.08}>
                <h3 className="h3 border-l-2 border-red pl-4">{title}</h3>
                <p className="mt-2 pl-4.5 text-muted">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="perguntas" title="Perguntas frequentes">
      <div className="max-w-3xl border-t border-white/12">
        {faq.map(([q, a]) => (
          <details key={q} name="faq" className="faq">
            <summary>{q}<Plus aria-hidden className="shrink-0 text-red" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
