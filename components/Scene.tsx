"use client";
import { Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const RED = "#E32636";
const pointer = { x: 0, y: 0 }; // -1..1, lido da janela porque o canvas fica atrás do conteúdo

/** Tela de um site moderno desenhada em canvas: nítida e sem baixar imagem. */
function useScreen(w: number, h: number) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!;
    const u = w / 100;
    const mobile = h > w;
    const box = (x: number, y: number, bw: number, bh: number, color: string, r = u) => {
      g.fillStyle = color;
      g.beginPath();
      g.roundRect(x, y, bw, bh, r);
      g.fill();
    };
    const text = (s: string, x: number, y: number, size: number, color = "#fff") => {
      g.fillStyle = color;
      g.font = `700 ${size}px Arial, sans-serif`;
      g.fillText(s, x, y);
    };
    const s = mobile ? 2.2 : 1;
    box(0, 0, w, h, "#100e0e", 0);
    text("Café Aurora", 6 * u, 7 * u * s, 3 * u * s, "#f6c58f");
    box(84 * u, 4.5 * u * s, 10 * u, 2.5 * u * s, RED);
    const top = mobile ? h * 0.2 : h * 0.28;
    ["Café fresco,", "do grão", "à xícara."].forEach((line, i) => text(line, 6 * u, top + i * 7.5 * u * s, 7 * u * s));
    const btn = top + 19 * u * s;
    box(6 * u, btn, 28 * u * (mobile ? 2 : 1), 6 * u * s, RED, 2 * u);
    text("Pedir agora", 10 * u, btn + 4 * u * s, 2.6 * u * s);
    if (!mobile) {
      g.fillStyle = "#f6c58f";
      g.beginPath();
      g.arc(76 * u, h * 0.45, 15 * u, 0, Math.PI * 2);
      g.fill();
      box(66 * u, h * 0.38, 20 * u, 12 * u, "#3a1d14", 3 * u);
    }
    const cw = mobile ? 88 * u : 27.5 * u;
    for (let i = 0; i < 3; i++) {
      const x = mobile ? 6 * u : 6 * u + i * 30.2 * u;
      const y = mobile ? h * 0.62 + i * 21 * u : h * 0.76;
      box(x, y, cw, mobile ? 18 * u : h * 0.18, "#201c1c", 2 * u);
      box(x + 3 * u, y + 3 * u * s, 8 * u, u * s, RED);
      text(["Espressos", "Padaria", "Grãos"][i], x + 3 * u, y + 8 * u * s, 2.6 * u * s);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [w, h]);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

const body = <meshStandardMaterial color="#3a3a42" metalness={0.75} roughness={0.32} />;

function Panel({ w, h, map, radius }: { w: number; h: number; map: THREE.Texture; radius: number }) {
  return (
    <>
      <RoundedBox args={[w, h, 0.09]} radius={radius} smoothness={3}>{body}</RoundedBox>
      <mesh position={[0, 0, 0.047]}>
        <planeGeometry args={[w - 0.14, h - 0.14]} />
        <meshBasicMaterial map={map} toneMapped={false} />
      </mesh>
    </>
  );
}

/** Passar o mouse destaca; clicar faz o aparelho girar uma volta. */
function Spinner({ children, reduced, ...props }: { children: React.ReactNode; reduced: boolean; position: [number, number, number]; rotation?: [number, number, number] }) {
  const inner = useRef<THREE.Group>(null);
  const turns = useRef(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    document.body.style.cursor = hover ? "pointer" : "";
    return () => void (document.body.style.cursor = "");
  }, [hover]);
  useFrame((_, dt) => {
    const g = inner.current!;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, turns.current * Math.PI * 2, 4, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, hover ? 1.06 : 1, 8, dt));
  });
  const stop = (e: ThreeEvent<PointerEvent | MouseEvent>) => e.stopPropagation();
  return (
    <group {...props}>
      <group
        ref={inner}
        onPointerOver={(e) => (stop(e), !reduced && setHover(true))}
        onPointerOut={() => setHover(false)}
        onClick={(e) => (stop(e), !reduced && turns.current++)}
      >
        {children}
      </group>
    </group>
  );
}

/** Monitor, notebook e celular, encaixados no espaço reservado do topo da página. */
function Devices({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const wide = useScreen(1024, 640);
  const tall = useScreen(390, 800);
  const { viewport, size } = useThree();

  useFrame((_, dt) => {
    const slot = document.getElementById("device-slot")?.getBoundingClientRect();
    if (!slot || !root.current || !tilt.current) return;
    const unit = viewport.width / size.width;
    root.current.position.set((slot.left + slot.width / 2 - size.width / 2) * unit, (size.height / 2 - slot.top - slot.height / 2) * unit, 0);
    root.current.scale.setScalar(Math.min((slot.width * unit) / 5.2, (slot.height * unit) / 4));
    root.current.visible = slot.bottom > -100;
    if (reduced) return;
    tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * 0.28 - 0.12, 3, dt);
    tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, pointer.y * 0.14 + 0.04, 3, dt);
  });

  const float = { speed: reduced ? 0 : 1.6, rotationIntensity: reduced ? 0 : 0.15, floatIntensity: reduced ? 0 : 0.35 };
  return (
    <group ref={root}>
      <group ref={tilt} rotation={[0.04, -0.12, 0]}>
        {/* monitor */}
        <Float {...float}>
          <Spinner reduced={reduced} position={[0.25, 0.5, -0.7]}>
            <Panel w={3.9} h={2.5} map={wide} radius={0.04} />
            <mesh position={[0, -1.55, -0.06]}><boxGeometry args={[0.3, 0.65, 0.08]} />{body}</mesh>
            <RoundedBox args={[1.4, 0.07, 0.6]} radius={0.03} position={[0, -1.88, 0]}>{body}</RoundedBox>
          </Spinner>
        </Float>
        {/* notebook */}
        <Float {...float}>
          <Spinner reduced={reduced} position={[-1.3, -0.85, 0.55]} rotation={[0, 0.3, 0]}>
            <group position={[0, 0.5, -0.02]} rotation={[-0.12, 0, 0]}><Panel w={2.1} h={1.35} map={wide} radius={0.04} /></group>
            <RoundedBox args={[2.15, 0.08, 1.2]} radius={0.035} position={[0, -0.24, 0.55]}>{body}</RoundedBox>
            <mesh position={[0, -0.195, 0.4]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.8, 0.65]} /><meshStandardMaterial color="#0c0c0e" /></mesh>
          </Spinner>
        </Float>
        {/* celular */}
        <Float {...float} speed={reduced ? 0 : 2.2}>
          <Spinner reduced={reduced} position={[1.85, -0.6, 0.8]} rotation={[0, -0.32, 0]}>
            <Panel w={0.95} h={1.9} map={tall} radius={0.045} />
          </Spinner>
        </Float>
      </group>
    </group>
  );
}

// Símbolos de código desenhados como traços: [x1, y1, x2, y2].
type Stroke = [number, number, number, number];
const symbols: Stroke[][] = [
  [[-.25, .25, -.5, 0], [-.5, 0, -.25, -.25], [-.08, -.3, .08, .3], [.25, .25, .5, 0], [.5, 0, .25, -.25]], // </>
  [[-.15, .35, -.28, .25], [-.28, .25, -.28, .08], [-.28, .08, -.4, 0], [-.4, 0, -.28, -.08], [-.28, -.08, -.28, -.25], [-.28, -.25, -.15, -.35], [.15, .35, .28, .25], [.28, .25, .28, .08], [.28, .08, .4, 0], [.4, 0, .28, -.08], [.28, -.08, .28, -.25], [.28, -.25, .15, -.35]], // { }
  [[-.14, .3, -.2, -.3], [.18, .3, .12, -.3], [-.3, .1, .3, .1], [-.3, -.1, .3, -.1]], // #
  [[-.4, .08, -.05, .08], [-.4, -.08, -.05, -.08], [.08, .2, .35, 0], [.35, 0, .08, -.2]], // =>
  [[-.18, .32, -.34, .32], [-.34, .32, -.34, -.32], [-.34, -.32, -.18, -.32], [.18, .32, .34, .32], [.34, .32, .34, -.32], [.34, -.32, .18, -.32]], // [ ]
];

function symbolGeometry(strokes: Stroke[]) {
  const parts = strokes.map(([x1, y1, x2, y2]) => {
    const g = new THREE.CapsuleGeometry(0.035, Math.hypot(x2 - x1, y2 - y1), 2, 8);
    g.rotateZ(Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2);
    g.translate((x1 + x2) / 2, (y1 + y2) / 2, 0);
    return g;
  });
  const merged = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  return merged;
}

/** Símbolos de código e partículas, com paralaxe de rolagem e cursor. */
function Ambient({ reduced, lite }: { reduced: boolean; lite: boolean }) {
  const group = useRef<THREE.Group>(null);
  const viewport = useThree((s) => s.viewport);
  const count = lite ? 6 : 14;

  const geometries = useMemo(() => symbols.map(symbolGeometry), []);
  const dots = useMemo(() => {
    const n = lite ? 120 : 420;
    // sequência determinística: mesma composição em toda visita
    const rnd = (i: number) => (((Math.sin(i * 127.1) * 43758.5453) % 1) + 1) % 1;
    return Float32Array.from({ length: n * 3 }, (_, i) => (rnd(i + 1) - 0.5) * (i % 3 === 2 ? 6 : 18) - (i % 3 === 2 ? 4 : 0));
  }, [lite]);
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g || reduced) return;
    g.position.x = THREE.MathUtils.damp(g.position.x, -pointer.x * 0.35, 2, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, pointer.y * 0.25, 2, dt);
  });
  useFrame(({ clock }, dt) => {
    if (!group.current || reduced) return;
    const span = viewport.height * 1.7;
    group.current.children.forEach((child, i) => {
      if (!(child instanceof THREE.Mesh)) return;
      const lift = (window.scrollY / window.innerHeight) * (0.6 + (i % 3) * 0.5) + clock.elapsedTime * 0.08;
      child.position.y = ((span * ((i * 0.618) % 1) + lift) % span) - span / 2;
      child.rotation.y += dt * (0.15 + (i % 4) * 0.08);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => {
        // empurra os símbolos para as bordas, longe do texto
        const x = (i % 2 ? 1 : -1) * viewport.width * (0.45 + ((i * 0.37) % 1) * 0.18);
        const white = i % 3 === 0;
        return (
          <mesh key={i} geometry={geometries[i % symbols.length]} position={[x, viewport.height * (((i * 0.618) % 1) - 0.5) * 1.6, -1.5 - (i % 4)]} rotation={[0.2, ((i % 5) - 2) * 0.35, 0]}>
            <meshStandardMaterial color={white ? "#f2f2f2" : RED} emissive={white ? "#000000" : "#4a060c"} metalness={0.5} roughness={0.35} transparent opacity={white ? 0.3 : lite ? 0.45 : 0.7} />
          </mesh>
        );
      })}
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[dots, 3]} /></bufferGeometry>
        <pointsMaterial color={RED} size={0.035} transparent opacity={0.7} />
      </points>
    </group>
  );
}

/** Avisa o CSS que já há um quadro na tela e, com movimento reduzido, redesenha só ao rolar. */
function Controller({ active, reduced }: { active: boolean; reduced: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useFrame(() => {
    if (active && document.documentElement.dataset.mode === "3d") document.documentElement.dataset.scene = "ready";
  });
  useEffect(() => {
    if (!reduced) return;
    const draw = () => invalidate();
    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    const t = setTimeout(draw, 300);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, [reduced, invalidate]);
  return null;
}

export default function Scene({ active, reduced, onLost }: { active: boolean; reduced: boolean; onLost: () => void }) {
  const [lite] = useState(() => window.matchMedia("(max-width: 820px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 40 }}
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      eventSource={document.body}
      eventPrefix="client"
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", () => {
          if (gl.domElement.isConnected) onLost(); // ignora a perda provocada ao desmontar
        }, { once: true })
      }
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} />
      <pointLight position={[-4, 1, 2]} color={RED} intensity={45} />
      <pointLight position={[4, -3, 1]} color={RED} intensity={30} />
      <Ambient reduced={reduced} lite={lite} />
      <Devices reduced={reduced} />
      <Controller active={active} reduced={reduced} />
    </Canvas>
  );
}
