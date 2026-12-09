const marcas = ["Redragon", "Zeinternacional", "Odyssey Cup", "Gloria", "Stake", "Parado sin Polo"];

export default function Marcas() {
  return (
    <section aria-label="Marcas y proyectos con los que trabajamos" className="overflow-hidden border-y border-white/10 py-6">
      <div className="marquee" style={{ "--vel": "45s" } as React.CSSProperties}>
        {[...marcas, ...marcas, ...marcas, ...marcas].map((m, i) => (
          <span key={i} aria-hidden={i >= marcas.length} className="titulo flex shrink-0 items-center gap-12 pr-12 text-2xl">
            {m}<span className="text-lma-rojo">✱</span>
          </span>
        ))}
      </div>
    </section>
  );
}
