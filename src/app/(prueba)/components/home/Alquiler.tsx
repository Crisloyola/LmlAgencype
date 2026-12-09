import Link from "next/link";
import { Etiqueta, Revelar } from "./ui";
import { Titulo } from "./Movimiento";

const categorias = [
  { e: "Imagen", t: "Cámaras", foto: "/equipo/sony-a7iv.png" },
  { e: "Sonido", t: "Audio", foto: "/equipo/shure-slxd24d.png" },
  { e: "En vivo", t: "Streaming", foto: "/equipo/atem-mini-extreme-iso.png" },
  { e: "Captura", t: "Video 4K", foto: "/equipo/elgato-cam-link-4k.png" },
];

export default function Alquiler() {
  return (
    <section id="alquiler" className="contenedor py-24 md:py-32">
      <Revelar>
        <Etiqueta>Alquiler</Etiqueta>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <Titulo className="titulo max-w-3xl text-3xl md:text-5xl">El equipo correcto, cuando lo necesitas.</Titulo>
          <Link href="/alquiler" className="btn-rojo">Ver equipos →</Link>
        </div>
      </Revelar>
      <ul className="mt-14 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {categorias.map((c, i) => (
          <li key={c.t}>
            <Revelar delay={i * 0.06} className="h-full">
              <Link href="/alquiler" className="tarjeta tarjeta-giro group flex h-full flex-col gap-4 rounded-3xl p-3 md:p-4">
                <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
                  <img src={c.foto} alt={`Alquiler de ${c.t.toLowerCase()}`} loading="lazy" className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-110" />
                </span>
                <span className="flex items-end justify-between gap-2 px-1.5 pb-1.5">
                  <span>
                    <span className="dato block text-lma-rojo">{c.e}</span>
                    <span className="titulo mt-1 block text-base [overflow-wrap:normal] sm:text-lg md:text-2xl">{c.t}</span>
                  </span>
                  <span aria-hidden className="mb-1 hidden h-8 w-8 shrink-0 sm:flex items-center justify-center rounded-full border border-white/30 text-sm transition group-hover:rotate-45 group-hover:border-lma-rojo group-hover:bg-lma-rojo">↗</span>
                </span>
              </Link>
            </Revelar>
          </li>
        ))}
      </ul>
    </section>
  );
}
