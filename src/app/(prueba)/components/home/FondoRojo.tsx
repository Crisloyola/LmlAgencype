import FondoLuz from "./FondoLuz";

/** Fondo de luz del header detrás del contenido. El contenedor necesita `isolate`, posición y `overflow-hidden`. */
export default function FondoRojo() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <FondoLuz />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
