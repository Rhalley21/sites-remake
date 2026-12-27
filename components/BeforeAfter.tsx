"use client";
import { MoveHorizontal } from "lucide-react";
import { useState } from "react";
import { MiniSite, OldSite } from "./MiniSite";
import { Reveal, Section } from "./ui";

export function BeforeAfter() {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [pos, setPos] = useState(50);
  const mobile = device === "mobile";
  return (
    <Section id="antes-depois" title="Veja o poder de uma reformulação." lead="Arraste o controle para comparar. Este é um projeto conceitual, criado para demonstração: não é um cliente real.">
      <Reveal>
        <div className="switch mb-6 w-fit" role="group" aria-label="Exemplo em">
          {(["desktop", "mobile"] as const).map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}>
              {device === d && <span className="pill" />}
              <span className="relative">{d === "desktop" ? "Computador" : "Celular"}</span>
            </button>
          ))}
        </div>
        <div className={`compare ${mobile ? "compare-mobile" : ""}`} style={{ "--pos": `${pos}%` } as React.CSSProperties}>
          <div className="compare-layer"><MiniSite mobile={mobile} /></div>
          <div className="compare-layer compare-old"><OldSite mobile={mobile} /></div>
          <div className="compare-line" aria-hidden><span><MoveHorizontal size={18} /></span></div>
          <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Comparar antes e depois" aria-valuetext={`${pos}% da versão antiga visível`} />
        </div>
        <div className={`mt-3 flex justify-between text-sm text-muted ${mobile ? "mx-auto max-w-[300px]" : "max-w-4xl"}`}>
          <span>Antes</span><span>Depois</span>
        </div>
      </Reveal>
    </Section>
  );
}
