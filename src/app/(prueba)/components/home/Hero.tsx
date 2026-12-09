"use client";
import { motion } from "framer-motion";
import FondoLuz from "./FondoLuz";
import { WHATSAPP } from "./ui";

const lineas = ["Llevamos tu marca", "a su punto", "de máxima luz."];

/** Cada letra baja y gira según su distancia al centro: titular en arco */
function Curva({ texto, orden }: { texto: string; orden: number }) {
  const letras = Array.from(texto);
  const medio = (letras.length - 1) / 2;
  return (
    <motion.span
      aria-hidden
      className="block whitespace-nowrap"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + orden * 0.12, duration: 0.7 }}
    >
      {letras.map((l, i) => {
        const x = medio ? (i - medio) / medio : 0;
        return (
          <span key={i} className="inline-block whitespace-pre" style={{ transform: `translateY(${(x * x * 0.14).toFixed(3)}em) rotate(${(x * 4).toFixed(2)}deg)` }}>
            {l}
          </span>
        );
      })}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24">
      <FondoLuz />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <p className="dato">Producción audiovisual y eventos en vivo</p>
        <h1 className="titulo mt-6 text-[clamp(1.9rem,min(7.8vw,11vh),6.5rem)] leading-[1.1]" aria-label={lineas.join(" ")}>
          {lineas.map((l, i) => <Curva key={l} texto={l} orden={i} />)}
        </h1>
        <p className="mt-8 max-w-md text-lg text-white/90">
          Alineamos marcas, talentos y audiencias en un mismo instante.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-rojo">Cotiza tu proyecto →</a>
          <a href="#trabajo" className="btn-linea">Ver nuestro trabajo →</a>
        </div>
      </div>

      <p aria-hidden className="dato absolute bottom-24 right-6 hidden [writing-mode:vertical-rl] lg:block">LMA / 2026</p>
      <div className="contenedor relative w-full pb-6">
        <div className="dato flex items-center justify-between gap-4 border-t border-white/20 pt-4">
          <span>Streaming · Esports · Eventos</span>
          <span className="hidden md:block">Baja ↓</span>
          <span className="hidden sm:block">Lima — Perú</span>
        </div>
      </div>
    </section>
  );
}
