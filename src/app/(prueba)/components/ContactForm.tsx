"use client";
import FondoRojo from "./home/FondoRojo";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const campos = [
  { name: "name", label: "Nombre", type: "text", auto: "name" },
  { name: "email", label: "Correo", type: "email", auto: "email" },
] as const;

const estilo = "mt-2 w-full border border-lma-grafito bg-black p-3 text-base text-white focus:border-white";

export default function ContactForm({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"" | "enviando" | "ok" | "error">("");

  useEffect(() => {
    if (!isOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("enviando");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="cotizar-titulo" onClick={(e) => e.stopPropagation()} className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-lma-grafito bg-[#0b0b0b] text-white">
        <div className="relative isolate overflow-hidden bg-lma-rojo p-6 pr-14">
          <FondoRojo />
          <h2 id="cotizar-titulo" className="titulo text-2xl">Cuéntanos tu proyecto</h2>
          <p className="mt-2 text-sm text-white/85">Fecha, lugar y qué quieres lograr. Te respondemos con una propuesta.</p>
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="absolute right-4 top-4 p-1 hover:bg-black/20"><X size={22} /></button>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {campos.map((c) => (
            <label key={c.name} className="dato block text-lma-gris">
              {c.label}
              <input name={c.name} type={c.type} autoComplete={c.auto} value={formData[c.name]} onChange={handleChange} required className={estilo} />
            </label>
          ))}
          <label className="dato block text-lma-gris">
            Mensaje
            <textarea name="message" value={formData.message} onChange={handleChange} required className={`${estilo} min-h-[120px]`} />
          </label>
          <button type="submit" disabled={status === "enviando"} className="btn-rojo w-full disabled:opacity-50">
            {status === "enviando" ? "Enviando…" : "Enviar mensaje"}
          </button>
          <p role="status" className="text-center text-sm text-lma-aqua">
            {status === "ok" && "Mensaje enviado. Te escribiremos pronto."}
            {status === "error" && "No se pudo enviar. Intenta otra vez o escríbenos por WhatsApp."}
          </p>
        </form>
      </div>
    </div>
  );
}
