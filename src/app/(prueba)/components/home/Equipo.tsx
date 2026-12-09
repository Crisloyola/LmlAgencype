import FondoRojo from "./FondoRojo";
import { Etiqueta, Revelar } from "./ui";
import { Titulo } from "./Movimiento";

const areas = [
  ["01", "Dirección y creatividad", "Idea, guion y propuesta visual."],
  ["02", "Producción y coordinación", "Cronograma, talentos y logística."],
  ["03", "Realización audiovisual", "Cámaras, dirección y post."],
  ["04", "Operación técnica", "Control room, señal y audio."],
] as const;

/* overflow-clip (no hidden) para no romper el sticky del título */
export default function Equipo() {
  return (
    <section id="equipo" className="relative isolate overflow-clip bg-lma-rojo">
      <FondoRojo />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black to-transparent" />

      <div className="contenedor grid gap-10 py-28 md:py-36 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-32">
          <Revelar>
            <Etiqueta className="[&>span]:bg-white">El equipo</Etiqueta>
          </Revelar>
          <Titulo className="titulo mt-6 text-4xl md:text-6xl">Muchas disciplinas. Un solo pulso.</Titulo>
          <Revelar delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-white/85">Dirección, producción, creatividad y operación técnica trabajan como una sola unidad para que cada proyecto llegue listo al momento que importa.</p>
          </Revelar>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {areas.map(([n, t, d], i) => (
            <li key={t}>
              <Revelar delay={i * 0.07} className="h-full">
                <article className="tarjeta-giro flex h-full min-h-48 flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-[#130506] p-6 shadow-[0_12px_30px_rgba(0,0,0,0.35)] md:min-h-60">
                  <p className="dato text-lma-rojo">{n}</p>
                  <div>
                    <h3 className="titulo text-xl md:text-2xl">{t}</h3>
                    <p className="mt-2 text-sm text-white/70">{d}</p>
                  </div>
                </article>
              </Revelar>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
