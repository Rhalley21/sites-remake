"use client";
import { AtSign, Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { contact } from "@/lib/site";
import { leadMessage, validPhone, waLink, type Lead } from "@/lib/whatsapp";
import { Reveal, Section } from "./ui";

export function ContactLinks() {
  const items = [
    { Icon: MessageCircle, label: "WhatsApp", text: "Chamar no WhatsApp", href: waLink(contact.whatsapp, "Olá, G&R DEVS! Quero falar sobre o meu site.") },
    { Icon: AtSign, label: "Instagram", text: contact.instagram && `@${contact.instagram}`, href: contact.instagram && `https://instagram.com/${contact.instagram}` },
    { Icon: Mail, label: "E-mail", text: contact.email, href: contact.email && `mailto:${contact.email}` },
  ];
  return (
    <ul className="space-y-3">
      {items.map(({ Icon, label, text, href }) => (
        <li key={label} className="flex items-center gap-3">
          <Icon size={20} className="shrink-0 text-red" aria-hidden />
          {href ? (
            <a className="navlink break-all" href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{text}</a>
          ) : (
            <span className="text-muted">{label}: a definir</span>
          )}
        </li>
      ))}
    </ul>
  );
}

const fields = [
  ["name", "Nome", "name", true],
  ["company", "Nome da empresa", "organization", true],
  ["phone", "WhatsApp com DDD", "tel", true],
  ["site", "Endereço do site atual (se houver)", "url", false],
] as const;

export function Contact() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lead = Object.fromEntries(new FormData(e.currentTarget)) as Lead;
    const missing = (["name", "company", "message"] as const).some((k) => !lead[k].trim());
    if (missing) return setError("Preencha nome, empresa e o que deseja melhorar.");
    if (!validPhone(lead.phone)) return setError("Informe o WhatsApp com DDD, por exemplo (86) 99999-0000.");
    setError("");
    const url = waLink(contact.whatsapp, leadMessage(lead));
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Section id="contato" title="Vamos transformar seu site?" lead="Conte um pouco sobre seu projeto e descubra como podemos modernizar a presença digital da sua empresa.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <form onSubmit={submit} className="card grid gap-4 sm:grid-cols-2" noValidate>
            {fields.map(([name, label, auto, required]) => (
              <label key={name} className="field">
                {label}
                <input name={name} autoComplete={auto} required={required} type={name === "phone" ? "tel" : "text"} inputMode={name === "site" ? "url" : undefined} maxLength={120} />
              </label>
            ))}
            <label className="field sm:col-span-2">
              O que deseja melhorar
              <textarea name="message" rows={4} required maxLength={800} />
            </label>
            <div className="sm:col-span-2">
              <p role="alert" className="mb-3 text-red-soft empty:hidden">{error}</p>
              <button type="submit" className="btn btn-red w-full sm:w-auto"><Send size={18} aria-hidden /> Solicitar avaliação</button>
              <p className="mt-3 text-sm text-muted">Abrimos o WhatsApp com a mensagem pronta; você confere e envia. O site não armazena seus dados.</p>
              {sent && <p role="status" className="mt-2 text-sm">O WhatsApp não abriu? <a className="underline" href={sent} target="_blank" rel="noopener noreferrer">Abrir a mensagem</a>.</p>}
            </div>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="h3 mb-5">Prefere falar direto?</h3>
          <ContactLinks />
          <p className="mt-6 max-w-sm text-muted">Atendimento online para empresas que querem renovar ou criar o seu site.</p>
        </Reveal>
      </div>
    </Section>
  );
}
