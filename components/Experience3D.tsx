"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { Component, useEffect, useState } from "react";
import { useMode } from "@/lib/mode";

// Three.js só é baixado quando alguém escolhe o modo 3D.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

class Boundary extends Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function Experience3D() {
  const on = useMode() === "3d";
  const reduced = !!useReducedMotion();
  const [supported, setSupported] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (on && supported === null) setSupported(hasWebGL());
  }, [on, supported]);

  const fail = () => setFailed(true);
  const unavailable = on && (supported === false || failed);

  // A composição em CSS some só quando a cena 3D já desenhou o primeiro quadro.
  useEffect(() => {
    if (!on || unavailable) delete document.documentElement.dataset.scene;
  }, [on, unavailable]);

  return (
    <>
      <AnimatePresence>
        {on && supported && !failed && (
          <motion.div className="scene" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Boundary onError={fail}>
              <Scene active={on} reduced={reduced} onLost={fail} />
            </Boundary>
          </motion.div>
        )}
      </AnimatePresence>
      {unavailable && <p role="status" className="notice">Seu navegador não conseguiu abrir o 3D. O site continua completo, com a versão visual leve.</p>}
    </>
  );
}
