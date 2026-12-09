import { Titulo } from "./home/Movimiento";
import FondoRojo from "./home/FondoRojo";
import { Etiqueta, Revelar } from "./home/ui";

const testimonios = [
  { marca: "Redragon", foto: "/gaming/redragon/re1.jpeg", logo: "/clientes/redragon.png", zoom: true, autor: "Team Redragon", rol: "Patrocinador oficial", texto: "LML Agency elevó la producción de nuestro torneo a otro nivel. Su equipo es altamente profesional, creativo y comprometido con cada detalle del evento." },
  { marca: "Zeinternacional", foto: "/gaming/zeinpresencial/Zeinternational-171.webp", logo: "/clientes/zeinternacional.png", autor: "Zein", rol: "Organizador del torneo", texto: "El Zeinternacional no sería lo mismo sin LML. Llevaron nuestra visión a la realidad con una transmisión impecable y una energía que contagió a toda la comunidad." },
  { marca: "Odyssey Cup", foto: "/gaming/odifinal/OdysseyCupFinal-2.webp", autor: "Equipo Odyssey", rol: "Organizadores", texto: "Desde la logística hasta el streaming en vivo, LML garantizó que cada momento fuera memorable. El profesionalismo de su equipo es excepcional." },
  { marca: "Lima Media Marathon", foto: "/gloria/LimaMediaMarathon-71.jpg", logo: "/clientes/gloria.png", autor: "Equipo Gloria", rol: "Patrocinador principal", texto: "Trabajar con LML para la Lima Media Marathon fue una experiencia extraordinaria. Su capacidad de adaptación y calidad técnica superó todas nuestras expectativas." },
];

function Comillas({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 36" className={className} fill="currentColor">
      <path d="M0 36V20C0 8.5 6 1.5 17 0l2 5.5C13 7 10.500 10.500 10.500 15H19v21H0Zm29 0V20C29 8.500 35 1.500 46 0l2 5.500C42 7 39.500 10.500 39.500 15H48v21H29Z" />
    </svg>
  );
}

function Autor({ t, claro = false }: { t: (typeof testimonios)[number]; claro?: boolean }) {
  return (
    <figcaption className="flex items-center gap-4">
      {"logo" in t ? (
        <span className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-black/10">
          <img src={t.logo} alt={`Logo de ${t.marca}`} loading="lazy" className={`h-full w-full object-contain ${"zoom" in t ? "scale-[1.6]" : ""}`} />
        </span>
      ) : (
        <span aria-hidden className={`titulo flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl ${claro ? "bg-white text-lma-rojo" : "bg-lma-rojo text-white"}`}>
          {t.marca[0]}
        </span>
      )}
      <span>
        <span className="titulo block text-lg leading-tight md:text-xl">{t.marca}</span>
        <span className="dato mt-1 block opacity-70">{t.autor} · {t.rol}</span>
      </span>
    </figcaption>
  );
}

export default function TestimonialsSection() {
  const [destacado, ...resto] = testimonios;
  return (
    <section id="testimonios" className="papel hoja">
      <div className="contenedor">
        <Revelar className="text-center">
          <Etiqueta className="justify-center">Clientes</Etiqueta>
          <Titulo className="titulo mx-auto mt-5 max-w-3xl text-3xl md:text-5xl">Buenos momentos merecen buenas palabras.</Titulo>
        </Revelar>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Revelar className="lg:row-span-3">
            <figure data-preview={destacado.foto} data-preview-label={destacado.marca} className="tarjeta-giro relative isolate flex h-full min-h-[26rem] flex-col justify-between gap-12 overflow-hidden rounded-3xl bg-lma-rojo p-8 text-white md:p-12">
              <FondoRojo />
              <Comillas className="h-10 w-12 text-white/90 md:h-14 md:w-16" />
              <blockquote className="text-2xl font-medium leading-snug md:text-4xl md:leading-tight">{destacado.texto}</blockquote>
              <Autor t={destacado} claro />
            </figure>
          </Revelar>

          {resto.map((t, i) => (
            <Revelar key={t.marca} delay={(i + 1) * 0.08}>
              <figure data-preview={t.foto} data-preview-label={t.marca} className="tarjeta-giro flex h-full flex-col justify-between gap-6 rounded-3xl bg-white p-7 text-black">
                <blockquote className="leading-relaxed text-lma-grafito">“{t.texto}”</blockquote>
                <Autor t={t} />
              </figure>
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  );
}
