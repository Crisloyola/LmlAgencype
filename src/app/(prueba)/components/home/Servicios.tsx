import { Titulo } from "./Movimiento";
import Link from "next/link";
import { Etiqueta, Revelar } from "./ui";

const servicios = [
  { t: "Transmisiones en vivo", foto: "/nochedorada/LaNocheDorada-27.jpg", obra: "La Noche Dorada", d: "Producción multicámara para streamers, creadores y marcas, en estudio o en exteriores.", href: "#trabajo" },
  { t: "Torneos y esports", foto: "/gaming/odifinal/OdysseyCupFinal-2.webp", obra: "Odyssey Cup", d: "Counter-Strike 2, Dota 2, Mobile Legends y más, desde la logística hasta la señal.", href: "#trabajo" },
  { t: "Eventos para instituciones", foto: "/gloria/LimaMediaMarathon-71.jpg", obra: "Lima Media Marathon", d: "Eventos corporativos y especiales con rigor técnico y trato cercano.", href: "#trabajo" },
  { t: "Contenido con creadores", foto: "/stream/fabio01.webp", obra: "Cuéntamelo todo", d: "Formatos con streamers y talentos que mueven comunidad.", href: "#trabajo" },
  { t: "Alquiler de equipos", foto: "/equipo/atem-mini-extreme-iso.png", obra: "ATEM Mini Extreme", d: "Cámaras, audio, switchers e iluminación en Lima.", href: "/alquiler" },
];

export default function Servicios() {
  return (
    <section id="servicios" className="papel hoja">
      <div className="contenedor">
        <Revelar>
          <Etiqueta>Lo que hacemos</Etiqueta>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <Titulo className="titulo max-w-3xl text-3xl md:text-5xl">Cada toma tiene un propósito.</Titulo>
            <a href="/brochure.pdf" download="LML_Agency_Brochure.pdf" className="btn-rojo !bg-black hover:!bg-lma-rojo">Descargar brochure ↓</a>
          </div>
        </Revelar>
        <ul className="atenuar mt-14 border-t border-black/30">
          {servicios.map((s, i) => (
            <li key={s.t} className="border-b border-black/15">
              <Link href={s.href} data-preview={s.foto} data-preview-label={s.obra} className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 transition-all hover:bg-black hover:px-5 hover:text-white md:grid-cols-[4rem_1.4fr_1fr_auto]">
                <span className="dato">0{i + 1}</span>
                <h3 className="titulo text-3xl md:text-3xl">{s.t}</h3>
                <p className="col-start-2 row-start-2 max-w-sm text-sm opacity-70 md:col-start-3 md:row-start-1">{s.d}</p>
                <span aria-hidden className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border border-current transition group-hover:rotate-45 group-hover:border-lma-rojo group-hover:bg-lma-rojo md:col-start-4">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
