import type { Metadata } from "next";
import Navbar from "../components/NavbarSection";
import Hero from "../components/home/Hero";
import Marcas from "../components/home/Marcas";
import { Encabezado } from "../components/home/ui";
import StreamerGamingGallery from "../components/StreamerGamingGallery";
import Experiencias from "../components/home/Experiencias";
import Servicios from "../components/home/Servicios";
import Equipo from "../components/home/Equipo";
import Proceso from "../components/home/Proceso";
import Testimonios from "../components/TestimonialsSection";
import Footer from "../components/Footer";
import { VistaPrevia } from "../components/home/Movimiento";

// Página de ejemplo: no aparece en buscadores
export const metadata: Metadata = {
  title: "Prueba de diseño",
  robots: { index: false, follow: false },
};

export default function Prueba() {
  return (
    <>
      <Navbar />
      <VistaPrevia />
      {/* overflow-x-clip (no hidden) para que funcionen las secciones sticky */}
      <main id="contenido" className="overflow-x-clip">
        <Hero />
        <Marcas />
        <section id="trabajo" className="contenedor py-24">
          <Encabezado etiqueta="Trabajo" titulo="Trabajos destacados" />
          <StreamerGamingGallery />
        </section>
        <Experiencias />
        <Servicios />
        <Equipo />
        <Proceso />
        <Testimonios />
      </main>
      <Footer />
    </>
  );
}
