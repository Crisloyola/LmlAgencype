import FondoRojo from "./FondoRojo";
import { Etiqueta, Revelar, WHATSAPP } from "./ui";
import { Titulo } from "./Movimiento";

const principios = [
  { e: "Precisión", t: "La calidad que se ve", d: "Rigor técnico, profesionalismo y compromiso en cada detalle." },
  { e: "Calidez", t: "La pasión que se siente", d: "Creatividad, respeto y colaboración. Cercanos, sin ser informales." },
  { e: "Adaptabilidad", t: "Donde tú elijas", d: "Una solución para cada escenario, en estudio o en locación." },
];

/* overflow-clip (no hidden) para que las tarjetas sticky sigan funcionando */
export default function Nosotros() {
  return (
    <section id="nosotros" className="relative isolate overflow-clip bg-lma-rojo">
      <FondoRojo />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-black to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black to-transparent" />

      <div className="contenedor grid gap-10 py-28 md:py-36 lg:grid-cols-[1fr_1.5fr]">
        <div className="self-start lg:sticky lg:top-32">
          <Revelar>
            <Etiqueta className="[&>span]:bg-white">Energía con control</Etiqueta>
          </Revelar>
          <Titulo className="titulo mt-5 text-3xl md:text-5xl">Una sola oportunidad. Todo bajo control.</Titulo>
          <p className="mt-5 max-w-xs text-lg text-white/85">Tres principios en cada proyecto, del brief a la señal al aire.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-claro mt-7">Hablemos →</a>
        </div>
        <ol className="space-y-5">
          {principios.map((p, i) => {
            const ultima = i === principios.length - 1;
            return (
              <li
                key={p.t}
                className={`sticky flex min-h-52 flex-col justify-between gap-8 rounded-3xl border p-7 shadow-[0_-12px_30px_rgba(0,0,0,0.5)] md:min-h-64 md:p-9 ${ultima ? "border-white bg-white text-black" : "border-white/15 bg-[#130506] text-white"}`}
                style={{ top: `${7.5 + i * 3}rem` }}
              >
                <p className="dato flex justify-between"><span>0{i + 1} — {p.e}</span><span>0{i + 1}/03</span></p>
                <div className="grid items-end gap-4 md:grid-cols-2">
                  <h3 className="titulo text-2xl md:text-3xl">{p.t}</h3>
                  <p className={ultima ? "text-black/70" : "text-white/75"}>{p.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
