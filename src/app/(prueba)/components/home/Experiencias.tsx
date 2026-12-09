import { Etiqueta, Revelar } from "./ui";
import { Titulo } from "./Movimiento";

const formatos = [
  { e: "Evento en vivo / Creadores", t: "La Noche Dorada", d: "Un evento con creadores, comunidad y marcas, producido de principio a fin.", foto: "/nochedorada/LaNocheDorada-46.jpg" },
  { e: "Broadcast / Streaming", t: "Producción multicámara", d: "Dirección técnica, operación y transmisión para contenidos que funcionan en tiempo real.", foto: "/gaming/odifinal/OdysseyCupFinal-2.webp" },
  { e: "Marca / Audiencia", t: "Activaciones con energía", d: "Ideas que se convierten en momentos presenciales, contenido y conversación alrededor de una marca.", foto: "/gloria/LimaMediaMarathon-71.jpg" },
];

export default function Experiencias() {
  return (
    <section id="experiencias" className="contenedor py-24 md:py-32">
      <Revelar>
        <Etiqueta>Experiencias</Etiqueta>
      </Revelar>
      <Titulo className="titulo mt-6 max-w-4xl text-3xl md:text-6xl">Cada formato pide una forma distinta de brillar.</Titulo>

      <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-2">
        {formatos.map((f, i) => (
          <Revelar key={f.t} delay={i * 0.08} className={i === 0 ? "lg:row-span-2" : ""}>
            <article className={`tarjeta-giro group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-black p-7 md:p-10 ${i === 0 ? "min-h-[28rem] lg:min-h-[40rem]" : "min-h-72"}`}>
              <img src={f.foto} alt={f.t} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <p className="dato text-lma-aqua">{f.e}</p>
              <h3 className={`titulo mt-3 ${i === 0 ? "text-4xl md:text-6xl" : "text-2xl md:text-3xl"}`}>{f.t}</h3>
              <p className="mt-3 max-w-md text-white/80">{f.d}</p>
            </article>
          </Revelar>
        ))}
      </div>
    </section>
  );
}
