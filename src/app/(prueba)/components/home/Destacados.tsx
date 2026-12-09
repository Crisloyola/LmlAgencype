"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Encabezado } from "./ui";

const proyectos = [
  { t: "La Noche Dorada", tipo: "Evento con creadores", img: "/nochedorada/LaNocheDorada-46.jpg" },
  { t: "Zeinternacional II", tipo: "Torneo de Dota 2", img: "/gaming/zeinpresencial/Zeinternational-171.webp" },
  { t: "Cuéntamelo todo", tipo: "Programa con Fabio Agostini", img: "/stream/fabio01.webp" },
  { t: "Lima Media Marathon", tipo: "Cobertura para Gloria", img: "/gloria/LimaMediaMarathon-71.jpg" },
  { t: "Odyssey Cup", tipo: "Final de Counter-Strike", img: "/gaming/odifinal/OdysseyCupFinal-2.webp" },
];

export default function Destacados() {
  const ref = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActivo(Math.min(proyectos.length - 1, Math.floor(v * proyectos.length))));
  const p = proyectos[activo];

  return (
    <section id="trabajo">
      <div className="contenedor">
        <Encabezado etiqueta="Trabajo destacado" titulo="Hecho para moverse. Pensado para recordarse." />
      </div>

      <div ref={ref} style={{ height: `${proyectos.length * 70}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-end overflow-hidden pb-8 pt-28">
          <div className="relative mx-auto w-full max-w-4xl flex-1">
            {proyectos.map((pr, i) => {
              const d = i - activo;
              return (
                <motion.figure
                  key={pr.t}
                  aria-hidden={d !== 0}
                  animate={{
                    x: d === 0 ? "0%" : `${(d % 2 ? 1 : -1) * 14}%`,
                    y: `${d * 62}%`,
                    scale: d === 0 ? 1 : 0.68,
                    opacity: Math.abs(d) > 1 ? 0 : d === 0 ? 1 : 0.35,
                  }}
                  transition={{ type: "spring", stiffness: 90, damping: 20 }}
                  style={{ zIndex: 10 - Math.abs(d) }}
                  className="absolute inset-x-5 top-[12%] h-[66%] overflow-hidden rounded-2xl bg-black shadow-2xl"
                >
                  <img src={pr.img} alt={pr.t} className="h-full w-full object-cover" />
                  <span className="dato absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-black">0{i + 1}</span>
                </motion.figure>
              );
            })}
          </div>

          <div className="contenedor relative z-20 w-full bg-gradient-to-t from-black via-black">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-lma-gris">{p.tipo}</p>
                <h3 className="titulo mt-1 text-2xl md:text-4xl">{p.t}</h3>
              </div>
              <div className="flex items-center gap-5">
                <p className="dato">0{activo + 1} / 0{proyectos.length}</p>
                <a href="#archivo" className="btn-rojo">Ver proyectos →</a>
              </div>
            </div>
            <div aria-hidden className="mt-5 h-0.5 bg-white/15">
              <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-lma-rojo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
