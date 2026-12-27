"use client";
import { motion } from "framer-motion";
import { useMode } from "@/lib/mode";

/** Entrada ao rolar; no modo 3D o bloco também gira em profundidade. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const deep = useMode() === "3d";
  // Sem `key` por modo: trocar de modo não pode remontar e apagar o que foi digitado.
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24, rotateX: 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: deep ? [18, 0] : 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: deep ? 0.8 : 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="section">
      <div className="wrap">
        <Reveal>
          <h2 id={`${id}-t`} className="h2">{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Inclina o cartão na direção do cursor (o CSS só usa as variáveis no modo 3D). */
export const tilt = {
  onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
  },
  onPointerLeave(e: React.PointerEvent<HTMLElement>) {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  },
};

export function Logo() {
  return (
    <a href="#inicio" className="logo" aria-label="G&R DEVS, início">
      <span aria-hidden className="text-red">&lt;/&gt;</span> G&amp;R DEVS
    </a>
  );
}
