"use client";
import { useEffect, useRef, useState } from "react";
import { Titulo } from "./Movimiento";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

export const WHATSAPP = "https://wa.link/7cmlp3";

export function Revelar({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Etiqueta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`dato flex items-center gap-2 ${className}`}>
      <span aria-hidden className="h-2 w-2 rounded-full bg-lma-rojo" />
      {children}
    </p>
  );
}

export function Encabezado({ etiqueta, titulo, texto, claro = false }: { etiqueta: string; titulo: string; texto?: string; claro?: boolean }) {
  return (
    <Revelar>
      <Etiqueta>{etiqueta}</Etiqueta>
      <div className="mt-5 grid items-end gap-5 md:grid-cols-[1.6fr_1fr]">
        <Titulo className="titulo text-3xl md:text-5xl">{titulo}</Titulo>
        {texto && <p className={`max-w-sm text-lg md:justify-self-end ${claro ? "text-lma-grafito" : "text-lma-gris"}`}>{texto}</p>}
      </div>
    </Revelar>
  );
}

export function Cifra({ hasta }: { hasta: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true });
  const quieto = useReducedMotion();
  const [n, setN] = useState(hasta);
  useEffect(() => {
    if (!visto || quieto) return;
    const a = animate(0, hasta, { duration: 1.4, onUpdate: (v) => setN(Math.round(v)) });
    return () => a.stop();
  }, [visto, quieto, hasta]);
  return <span ref={ref} className="tabular-nums">{n}+</span>;
}
