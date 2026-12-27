"use client";
import { useSyncExternalStore } from "react";

export type Mode = "normal" | "3d";
const KEY = "grdevs-mode";
const EVENT = "grdevs-mode-change";

/** Roda antes da pintura para não piscar o modo errado. */
export const modeScript = `try{if(localStorage.getItem("${KEY}")==="3d")document.documentElement.dataset.mode="3d"}catch(e){}`;

const read = (): Mode => (document.documentElement.dataset.mode === "3d" ? "3d" : "normal");

export function setMode(mode: Mode) {
  document.documentElement.dataset.mode = mode;
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // navegação privada: vale só para esta visita
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export const useMode = () => useSyncExternalStore(subscribe, read, (): Mode => "normal");
