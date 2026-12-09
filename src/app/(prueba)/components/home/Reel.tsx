"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";

const REEL = "https://www.tiktok.com/@lml_agency/video/7563435975871892744";
const marcas = ["Redragon", "Zeinternacional", "Odyssey Cup", "Gloria", "Stake", "Parado sin Polo"];

export default function Reel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.72, 1]);

  return (
    <>
      <section ref={ref} className="contenedor py-20 text-center">
        <p className="titulo text-4xl md:text-7xl">En vivo</p>
        <motion.a
          href={REEL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver nuestro video de La Noche Dorada en TikTok"
          style={{ scale }}
          className="group relative my-1 block overflow-hidden rounded-3xl"
        >
          <img src="/nochedorada/LaNocheDorada-27.jpg" alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105 md:aspect-video" />
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lma-rojo transition group-hover:scale-110">
            <Play fill="currentColor" size={28} />
          </span>
        </motion.a>
        <p className="titulo relative text-4xl text-lma-rojo md:text-7xl">Con control</p>
      </section>

      <section className="pb-24">
        <p className="dato mb-6 text-center text-lma-gris">Marcas y proyectos con los que trabajamos</p>
        <div className="overflow-hidden border-y border-white/10 py-6">
          <div className="marquee" style={{ "--vel": "45s" } as React.CSSProperties}>
            {[...marcas, ...marcas, ...marcas, ...marcas].map((m, i) => (
              <span key={i} aria-hidden={i >= marcas.length} className="titulo flex shrink-0 items-center gap-12 pr-12 text-2xl">
                {m}<span className="text-lma-rojo">✱</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
