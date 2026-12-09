"use client";
import { Fragment, useEffect, useRef } from "react";
import Lenis from "lenis";
import { motion, useInView, useReducedMotion } from "framer-motion";

/** Scroll suave con inercia (como Ludiq) y cursor con anillo (como XP Agencia). */
export function Movimiento() {
  const anillo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -80 } });
    let raf = requestAnimationFrame(function tick(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const el = anillo.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, cx = x, cy = y, raf = 0, grande = false;
    const mover = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      grande = !!(e.target as HTMLElement | null)?.closest("a, button, summary, [role=button]");
      el.style.opacity = "1";
    };
    const salir = () => (el.style.opacity = "0");
    const tick = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${grande ? 2.2 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", mover);
    document.documentElement.addEventListener("pointerleave", salir);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("pointerleave", salir);
    };
  }, []);

  return (
    <div
      ref={anillo}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-8 w-8 rounded-full border border-white opacity-0 mix-blend-difference transition-[opacity,scale] duration-300 [@media(hover:hover)_and_(pointer:fine)]:block"
    />
  );
}

/** Título que se revela palabra por palabra, como máscara que sube. */
export function Titulo({ children, className = "" }: { children: string; className?: string }) {
  const quieto = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.2 });
  const palabras = children.split(" ");
  return (
    <h2 ref={ref} className={className} aria-label={children}>
      {palabras.map((p, i) => (
        <Fragment key={i}>
        <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
          <motion.span
            className="inline-block"
            initial={quieto ? false : { y: "110%" }}
            animate={visto ? { y: 0 } : undefined}
            transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            {p}
          </motion.span>
        </span>
        {i < palabras.length - 1 && " "}
        </Fragment>
      ))}
    </h2>
  );
}

/** Cuadro con la foto de un trabajo que sigue al puntero sobre cualquier elemento con `data-preview="/ruta.jpg"`. */
export function VistaPrevia() {
  const caja = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const etiqueta = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = 288, H = 192;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, activo: string | null = null;
    const cache = new Set<string>();

    const pintar = () => {
      cx += (x - cx) * (quieto ? 1 : 0.16);
      cy += (y - cy) * (quieto ? 1 : 0.16);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(pintar);
    };

    const mostrar = (src: string, texto: string) => {
      if (!cache.has(src)) { const i = new Image(); i.src = src; cache.add(src); }
      if (activo !== src && img.current) { img.current.src = src; img.current.alt = texto; }
      if (etiqueta.current) etiqueta.current.textContent = texto;
      activo = src;
      el.dataset.on = "1";
      if (!raf) { cx = x; cy = y; raf = requestAnimationFrame(pintar); }
    };
    const ocultar = () => {
      el.dataset.on = "0";
      activo = null;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const mover = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-preview]");
      const nx = e.clientX + 28, ny = e.clientY + 24;
      x = nx + W > innerWidth - 12 ? e.clientX - W - 28 : nx;
      y = Math.min(Math.max(12, ny), innerHeight - H - 12);
      if (t) mostrar(t.dataset.preview!, t.dataset.previewLabel ?? "");
      else if (activo) ocultar();
    };

    addEventListener("pointermove", mover, { passive: true });
    document.addEventListener("pointerleave", ocultar);
    addEventListener("scroll", ocultar, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", mover);
      document.removeEventListener("pointerleave", ocultar);
      removeEventListener("scroll", ocultar);
    };
  }, []);

  return (
    <div
      ref={caja}
      aria-hidden
      data-on="0"
      className="pointer-events-none fixed left-0 top-0 z-[250] hidden h-48 w-72 overflow-hidden rounded-2xl bg-black opacity-0 shadow-2xl ring-1 ring-white/20 transition-opacity duration-300 data-[on='1']:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <img ref={img} alt="" className="h-full w-full object-cover" />
      <span ref={etiqueta} className="dato absolute bottom-2 left-2 rounded-full bg-black/70 px-3 py-1 backdrop-blur" />
    </div>
  );
}
