"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { setMode, useMode } from "@/lib/mode";
import { nav } from "@/lib/site";
import { Logo } from "./ui";

function ModeSwitch() {
  const mode = useMode();
  return (
    <div role="group" aria-label="Modo de visualização" className="switch">
      {(["normal", "3d"] as const).map((m) => (
        <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
          {mode === m && <motion.span layoutId="switch-pill" className="pill" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
          <span className="relative">{m === "3d" ? "3D" : "NORMAL"}</span>
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="header">
      <div className="wrap flex h-18 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Principal" className="hidden gap-7 lg:flex">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="navlink">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ModeSwitch />
          <button type="button" className="grid size-10 place-items-center lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label="Menu" className="overflow-hidden border-t border-white/10 bg-bg lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="wrap flex flex-col py-3">
              {nav.map(([label, href]) => (
                <a key={href} href={href} className="py-3 text-lg" onClick={() => setOpen(false)}>{label}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
