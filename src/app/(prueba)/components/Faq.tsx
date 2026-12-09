"use client";
import { Titulo } from "./home/Movimiento";
import { Etiqueta, WHATSAPP } from "./home/ui";

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQWithImage() {
  const faqs: FAQ[] = [
    {
      question: "¿Quiénes somos?",
      answer:
        "LML Agency es una productora peruana especializada en eventos digitales y Esports. Creamos experiencias únicas en transmisiones en vivo, contenidos para streamers y eventos gamer de alto impacto.",
    },
    {
      question: "¿Qué servicios ofrecen?",
      answer:
        "Actualmente ofrecemos producciones digitales tanto en estudio como en locaciones externas. Hemos realizado torneos de Counter-Strike 2, Dota 2, y Mobile Legends: Bang Bang, entre otros. Además, hemos trabajado en proyectos destacados como CUÉNTAMELO TODO de Fabio Agostini, DUELO DE COCINA EN PAREJAS de Patricio Parodi, y COCINANDO CON LA SERPA de Claudia Serpa.",
    },
    {
      question: "¿En qué país operan?",
      answer:
        "Nuestro centro de operaciones está ubicado en Perú, pero podemos cubrir cualquier evento alrededor del mundo previa coordinación y separación de la(s) fecha(s).",
    },
    {
      question: "¿Cómo puedo contratar sus servicios?",
      answer:
        "Para contactarnos de una manera más directa, envíanos un mail al correo electrónico o escríbenos un mensaje al WhatsApp. De igual manera, puedes llenar el formulario en la Web y nosotros nos pondremos en contacto contigo para poder conversar sobre tu proyecto y hacerlo realidad con el más alto estándar de calidad.",
    },
    {
      question: "¿Cuál es el plazo mínimo para reservar con ustedes?",
      answer:
        "Lo recomendable es hacerlo con un tiempo mayor a una semana para poder realizar la evaluación correcta de la propuesta y así darle una cotización adecuada. Si el evento es fuera del estudio necesitamos hacer un trabajo de scouting para tener claro los espacios y setup que se utilizará.",
    },
    {
      question: "¿Cuáles son sus tarifas?",
      answer:
        "Tenemos unas tarifas super competitivas para el alquiler del estudio + operarios en el horario de 9am a 6pm. Para los eventos especiales o trabajos personalizados, debemos cotizar de manera independiente pero nos adaptamos al presupuesto que puedan tener. No tengan miedo ni duden en preguntar que estamos para servirles.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="contenedor grid gap-10 pb-24 lg:grid-cols-[1fr_1.4fr]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div>
        <Etiqueta>Antes de escribirnos</Etiqueta>
        <Titulo className="titulo mt-5 text-3xl md:text-5xl">Preguntas, respondidas.</Titulo>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-linea mt-7">Hacer otra pregunta →</a>
      </div>
      <div className="self-start border-t border-lma-grafito">
        {faqs.map((faq) => (
          <details key={faq.question} name="faq" className="group border-b border-lma-grafito px-4 py-5 transition-colors open:bg-[#0f0f0f]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 titulo text-2xl">
              {faq.question}
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl transition group-open:rotate-45 group-open:border-lma-rojo group-open:bg-lma-rojo">+</span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-lma-gris">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
