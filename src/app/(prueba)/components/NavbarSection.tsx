"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import ContactForm from "./ContactForm";

const links = [
  { label: "Trabajo", id: "trabajo" },
  { label: "Servicios", id: "servicios" },
  { label: "Equipo", id: "equipo" },
  { label: "Proceso", id: "proceso" },
  { label: "Clientes", id: "testimonios" },
];

export default function NavbarSection() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(false);
  const [activa, setActiva] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-white focus:p-3 focus:text-black">
        Saltar al contenido
      </a>
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 bottom-0 z-[60] h-[3px] origin-left bg-lma-rojo" />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="overflow-hidden bg-lma-rojo py-1.5">
          <div className="marquee" style={{ "--vel": "40s" } as React.CSSProperties}>
            {Array.from({ length: 8 }, (_, i) => (
              <p key={i} aria-hidden={i > 0} className="dato flex shrink-0 gap-8 pr-8">
                <span>✦ Tu momento ocurre una sola vez</span>
                <span>✦ Cotizamos nuevos proyectos</span>
              </p>
            ))}
          </div>
        </div>
        <div className="border-b border-white/10 bg-black/75 backdrop-blur-xl">
          <nav className="contenedor flex h-16 items-center justify-between">
            <Link href="/" aria-label="Latam Masters Agency, inicio">
              <img src="/brand/logo-blanco.png" alt="Latam Masters Agency" className="h-9 w-auto" />
            </Link>
            <ul className="dato hidden items-center gap-8 lg:flex">
              {links.map((l) => (
                <li key={l.id}>
                  <Link href={`/#${l.id}`} aria-current={activa === l.id ? "true" : undefined} className={`transition ${activa === l.id ? "text-lma-rojo" : "text-white/80 hover:text-white"}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/alquiler" className="text-lma-aqua hover:text-white">Alquiler ↗</Link></li>
            </ul>
            <div className="flex items-center gap-2">
              <button onClick={() => setForm(true)} className="btn-rojo !px-5 !py-2.5">Cotizar →</button>
              <button onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open} className="flex h-10 w-10 items-center justify-center lg:hidden">
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>
          {open && (
            <ul className="contenedor border-t border-white/10 py-3 lg:hidden">
              {[...links.map((l) => ({ label: l.label, href: `/#${l.id}` })), { label: "Alquiler", href: "/alquiler" }, { label: "Brochure", href: "/brochure.pdf" }].map((l) => (
                <li key={l.label} className="border-b border-white/10 last:border-0">
                  <Link href={l.href} onClick={() => setOpen(false)} className="titulo block py-3 text-3xl">{l.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>
      <ContactForm isOpen={form} onClose={() => setForm(false)} />
    </>
  );
}
