export type Lead = { name: string; company: string; phone: string; site: string; message: string };

/** Sem número configurado, o wa.me abre o WhatsApp para o visitante escolher o contato. */
export function waLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const validPhone = (v: string) => /^\d{10,13}$/.test(v.replace(/\D/g, ""));

export function leadMessage(l: Lead) {
  return [
    "Olá, G&R DEVS! Quero solicitar uma avaliação do meu site.",
    "",
    `Nome: ${l.name.trim()}`,
    `Empresa: ${l.company.trim()}`,
    `WhatsApp: ${l.phone.trim()}`,
    `Site atual: ${l.site.trim() || "ainda não tenho"}`,
    `O que desejo melhorar: ${l.message.trim()}`,
  ].join("\n");
}
