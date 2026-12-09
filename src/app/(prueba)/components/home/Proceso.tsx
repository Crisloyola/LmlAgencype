import { Titulo } from "./Movimiento";
import FondoRojo from "./FondoRojo";
import { Etiqueta, WHATSAPP } from "./ui";

const pasos = [
  { e: "Brief", t: "Conversamos", d: "Nos cuentas qué quieres lograr, la fecha y el lugar. Ideal con más de una semana de anticipación." },
  { e: "Preproducción", t: "Scouting y propuesta", d: "Revisamos espacios, definimos el setup y cotizamos." },
  { e: "Al aire", t: "Producimos en vivo", d: "Montaje, control room y dirección el día del evento." },
  { e: "Cierre", t: "Entregamos", d: "Tu marca queda en el aire y en el registro." },
];

export default function Proceso() {
  return (
    <section id="proceso" className="contenedor grid gap-10 py-24 lg:grid-cols-[1fr_1.5fr]">
      <div className="self-start lg:sticky lg:top-32">
        <Etiqueta>Cómo trabajamos</Etiqueta>
        <Titulo className="titulo mt-5 text-3xl md:text-5xl">De tu idea a la señal al aire.</Titulo>
        <p className="mt-5 max-w-xs text-lg text-lma-gris">Cuatro pasos y un cronograma claro. Siempre sabes qué viene.</p>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-linea mt-7">Empezar ahora →</a>
      </div>
      <ol className="space-y-5">
        {pasos.map((p, i) => (
          <li
            key={p.t}
            className={`sticky flex min-h-52 flex-col justify-between gap-8 md:min-h-64 rounded-3xl border border-white/10 p-7 shadow-[0_-12px_30px_rgba(0,0,0,0.5)] md:p-9 ${i === pasos.length - 1 ? "isolate overflow-hidden bg-lma-rojo" : "bg-[#151313]"}`}
            style={{ top: `${7.5 + i * 3}rem` }}
          >
            {i === pasos.length - 1 && <FondoRojo />}
            <p className="dato flex justify-between"><span>0{i + 1} — {p.e}</span><span>0{i + 1}/04</span></p>
            <div className="grid items-end gap-4 md:grid-cols-2">
              <h3 className="titulo text-2xl md:text-3xl">{p.t}</h3>
              <p className="text-white/75">{p.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
