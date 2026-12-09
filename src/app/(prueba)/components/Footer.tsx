'use client';

import Link from 'next/link';
import { useState } from 'react';
import TermsModal from './TermsModal';
import FondoLuz from './home/FondoLuz';
import { WHATSAPP } from './home/ui';

const redes = [
  ['Instagram', 'https://www.instagram.com/lmlagencype/'],
  ['TikTok', 'https://www.tiktok.com/@lmlagency'],
  ['Facebook', 'https://www.facebook.com/lmlagencype/'],
  ['Discord', 'https://discord.gg/lmlagency'],
  ['Twitch', 'https://www.twitch.tv/lmlagencype'],
  ['Kick', 'https://kick.com/lmlagencype'],
];

export default function Footer() {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden px-5 py-32 text-center">
        <FondoLuz />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black" />
        <div className="relative">
        <p className="text-lg">Tu momento ocurre una sola vez.</p>
        <h2 className="titulo mx-auto mt-6 max-w-4xl text-4xl md:text-6xl">Tu marca está lista para brillar.</h2>
        <p className="mt-6 text-white/80">Cuéntanos qué quieres lograr y armamos la producción.</p>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-rojo mt-8">Cotiza tu proyecto →</a>
        </div>
      </section>

      <footer>
        <div className="contenedor"><div className="grid gap-10 border-t border-lma-grafito pt-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <img src="/brand/logo-blanco.png" alt="Latam Masters Agency" className="h-14 w-auto" />
            <p className="mt-4 text-sm text-lma-gris">Producción audiovisual y eventos en vivo para marcas e instituciones.</p>
          </div>
          <nav aria-label="Secciones">
            <h3 className="dato mb-4 text-lma-aqua">Explorar</h3>
            <ul className="space-y-2 text-sm text-lma-gris">
              <li><Link href="/#servicios" className="hover:text-white">Servicios</Link></li>
              <li><Link href="/#trabajo" className="hover:text-white">Trabajo</Link></li>
              <li><Link href="/#equipo" className="hover:text-white">Equipo</Link></li>
              <li><Link href="/alquiler" className="hover:text-white">Alquiler de equipos</Link></li>
              <li><a href="/brochure.pdf" download="LML_Agency_Brochure.pdf" className="hover:text-white">Descargar brochure</a></li>
            </ul>
          </nav>
          <div>
            <h3 className="dato mb-4 text-lma-aqua">Redes</h3>
            <ul className="space-y-2 text-sm text-lma-gris">
              {redes.map(([n, href]) => <li key={n}><a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{n} ↗</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="dato mb-4 text-lma-aqua">Contacto</h3>
            <ul className="space-y-2 break-all text-sm text-lma-gris">
              <li><a href="mailto:lguerrero@lmlagencype.com" className="hover:text-white">lguerrero@lmlagencype.com</a></li>
              <li><a href="mailto:info@lmlagencype.com" className="hover:text-white">info@lmlagencype.com</a></li>
            </ul>
          </div>
        </div></div>

        <div className="contenedor">
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-lma-grafito py-8 pr-16 text-xs text-lma-gris sm:flex-row">
            <p>© 2026 LML Agency · Latam Masters Agency</p>
            <button onClick={() => setShowTerms(true)} className="w-fit underline underline-offset-4 hover:text-white">Términos y Condiciones</button>
          </div>
        </div>
      </footer>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-lg transition hover:scale-110">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" />
        </svg>
      </a>

      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </>
  );
}
