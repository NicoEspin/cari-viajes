// Snapshot and individual ratings supplied by Cari. Not an API connection.
export const googleReviews = {
  rating: "4,9",
  count: 19,
  profileUrl: "https://share.google/Cy9JHKlBiSvztswCb",
  reviewsUrl: "https://www.google.com/search?q=cari+turismo#lrd=0x83e60597f634651:0x3652e0f88a5f2c86,1,,,,",
} as const;

export type GoogleReview = { author: string; rating: 4 | 5; text: string; excerpt?: boolean };

export const testimonials: GoogleReview[] = [
  { author: "Sabrina Rodriges", rating: 4, text: "Muchas gracias Cari Turismo ,hermoso momento vivimos en el recorrido.\nPor muchos más momentos así." },
  { author: "Lorena Vera", rating: 5, text: "Hola gente linda que hermosa experiencia más que feliz de ver la sonrisa de mi nené de 6 años eso me lleno el alma gracias" },
  { author: "Natalia Zotta", rating: 5, text: "Excelente!!! Rapido confiable y puntual. Lo recomiendo" },
  { author: "Fernanda Iglesias", rating: 5, text: "Hermosas excursiones...excelente servicio...los choferes/guías...una calidad humana fenomenal" },
  { author: "Mariana Arevalo", rating: 5, text: "Hermosa excursión y muy atentos, hasta me acercaron el baucher a dónde nos estamos hospedando, 💯 recomendable" },
  { author: "David Abadie", rating: 5, text: "Muy amable la atención, buenos precios, nos hizo descuento en Aerosilla, tiene distintas opciones de pago, y nos mandó con un excelente guía y chofer. Recomiendo🙌" },
  { author: "Hector Canal", rating: 5, text: "Muy linda excursion\nExcente guía y conductor", excerpt: true },
  { author: "Maria bombero 214 Pistan", rating: 5, text: "Sin duda siempre la mejor opción ..desde el dia cero que uno hace la reserva...la amabilidad ...hasta concluida la excursión.\nCada año ..siempre voy con cari turismo...cada año conociendo un lugar", excerpt: true },
  { author: "Patricia Scalzo", rating: 5, text: "Excelente las excursiones, la calidad de los vehículos, la atención de los choferes/guía.\nCari muy amable, ejecutiva, va al hotel\nMuy recomendable está empresa" },
  { author: "Romi Bazan", rating: 5, text: "La experiencia con la agencia fue espectacular, el servicio que te venden es exactamente igual al que te brindan.\nTodo bien, súper bien." },
  { author: "Regi Zaffarano", rating: 5, text: "Excelente servicio. A través de WhatsApp organice mis tardes. Facil y rápido. Recomendable" },
  { author: "Lucia Barraza", rating: 5, text: "Excelente servicio y experiencia en las contrataciones que hicimos. Cari una genia!!" },
  { author: "xime", rating: 5, text: "Excelente atencion, buena predisposición. Calidad y servio excelente" },
  { author: "Mariana Crededio", rating: 5, text: "Buena atención y coordinación. Brinda muy buen servicio" },
  { author: "Julieta Salinas", rating: 5, text: "Increíble, somos una pareja de recién casados, nos encantó la experiencia de la cumbrecita, av. G. belgrano y los molinos. Nos llevó Alfio con muy buena predisposición y buena onda. Muy recomendable!" },
  { author: "Lucas F Sala", rating: 5, text: "Excelente servicio y atención", excerpt: true },
  { author: "walter cini", rating: 5, text: "Muy buena atención y predisposición!!! Beto un genio!!" },
  { author: "Jose Maria Antuña Amado", rating: 5, text: "Excelente atención" },
  { author: "Gloria Rios", rating: 5, text: "Muy recomendable" },
];
