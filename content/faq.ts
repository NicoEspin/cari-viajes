export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "¿Cómo reservo una excursión en Carlos Paz?",
    answer:
      "Escribinos por WhatsApp con tus fechas, la cantidad de personas y la excursión que te interesa. Consultá la disponibilidad, la tarifa y los pasos para confirmar tu reserva.",
  },
  {
    question: "¿Necesito pagar por adelantado?",
    answer:
      "Las condiciones de pago pueden variar según la experiencia y el prestador. Consultá el importe, los medios de pago y si se requiere una seña antes de confirmar.",
  },
  {
    question: "¿Las excursiones salen todos los días?",
    answer:
      "Los días y horarios dependen de cada recorrido, la temporada y la disponibilidad. En las fichas encontrás información orientativa; confirmá la salida para tus fechas por WhatsApp.",
  },
  {
    question: "¿Qué pasa si llueve o hay mal tiempo?",
    answer:
      "El clima puede modificar una salida. Antes de reservar, consultá las condiciones del prestador para cambios, cancelaciones y reprogramaciones de esa experiencia.",
  },
  {
    question: "¿Pueden organizar una salida para un grupo o evento?",
    answer:
      "Podés consultar por city tours para grupos y traslados especiales. Contanos la fecha, la cantidad de personas, el punto de salida y el plan que tienen en mente para evaluar las opciones.",
  },
];
