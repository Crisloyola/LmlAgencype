"use client";
import { useRef } from "react";
import { Encabezado } from "./home/ui";

const hitos = [
  { year: "2015", image: "/histori/2015.webp", text: "Lobockz regresa a los esports" },
  { year: "2019", image: "/histori/gaminA.png", text: "Lobockz trabaja en Live Media como Esports Director" },
  { year: "2021", image: "/histori/ssl.png", text: "Lobockz crea SSL Entertainment y empieza su independización" },
  { year: "2023", image: "/histori/lml.webp", text: "Lobockz crea Latam Masters League" },
  { year: "2024", image: "/histori/lmlL.png", text: "Luis Guerrero lanza LML Agency" },
  { year: "2025", image: "/stream/c01.webp", text: "La agencia se hace un espacio en el mercado peruano" },
];

export default function Historia() {
  const ref = useRef<HTMLOListElement>(null);
  const mover = (dir: number) => ref.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section id="historia" className="contenedor py-24">
      <Encabezado etiqueta="Trayectoria" titulo="Nuestra historia" />
      <div className="mt-8 flex justify-end gap-2">
        <button onClick={() => mover(-1)} aria-label="Años anteriores" className="btn-linea !px-5">←</button>
        <button onClick={() => mover(1)} aria-label="Años siguientes" className="btn-linea !px-5">→</button>
      </div>
      <ol ref={ref} className="scrollbar-hide mt-4 flex snap-x overflow-x-auto">
        {hitos.map((h) => (
          <li key={h.year} className="group w-72 shrink-0 snap-start">
            <p className="titulo text-4xl">{h.year}</p>
            <div className="relative my-4 h-px bg-lma-grafito">
              <span aria-hidden className="absolute -top-[5px] left-0 h-[11px] w-[11px] rotate-45 bg-lma-rojo" />
            </div>
            <div className="pr-3">
              <img src={h.image} alt="" loading="lazy" className="muesca h-44 w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
              <p className="mt-3 text-sm text-lma-gris">{h.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
