import { ArrowUpRight, Star } from "lucide-react";
import { googleReviews, testimonials } from "@/content/testimonials";
import { ReviewsCarousel } from "@/components/motion/ReviewsCarousel";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function GoogleReviewsSection() {
  return (
    <section id="testimonios" aria-labelledby="reviews-heading" className="reviews-section overflow-hidden bg-[var(--sand)] py-[var(--home-section-y)] md:py-[var(--home-section-y-lg)]">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
          <div className="max-w-2xl">
            <SectionEyebrow>Historias que vuelven con vos</SectionEyebrow>
            <h2 id="reviews-heading" className="mt-5 font-display text-5xl font-normal leading-[1.05] text-[var(--text-primary)] md:text-7xl">
              El viaje pasa.<br /><em className="text-[var(--brand-primary)]">Lo lindo queda.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[var(--text-secondary)]">Así vivieron Carlos Paz y las sierras quienes eligieron viajar con Cari.</p>
          </div>
          <a href={googleReviews.reviewsUrl} target="_blank" rel="noopener noreferrer" className="group flex w-fit items-center gap-5 rounded-2xl border border-[#d9dfd6] bg-white/60 px-6 py-5" aria-label={`${googleReviews.rating} sobre 5, ${googleReviews.count} opiniones. Ver reseñas en Google (abre en otra pestaña)`}>
            <span className="font-display text-6xl leading-none text-[#064b3e]">{googleReviews.rating}</span>
            <span>
              <span aria-hidden="true" className="block text-xl tracking-[0.1em] text-[#9a6900]">★★★★★</span>
              <span className="mt-1 block text-xs font-medium text-[var(--text-secondary)]">{googleReviews.count} opiniones en Google</span>
              <span className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#04755f]">Ver reseñas <ArrowUpRight size={14} aria-hidden="true" /></span>
            </span>
          </a>
        </div>
      </div>
      <ReviewsCarousel>
        {testimonials.map((review, index) => (
          <li key={review.author} className={`review-card ${index % 4 === 0 ? "review-card-dark" : ""}`}>
            <div className="flex items-start justify-between">
              <span aria-hidden="true" className="font-display text-5xl leading-none opacity-35">“</span>
              <span role="img" aria-label={`${review.rating} de 5 estrellas`} className="review-stars flex gap-1 pt-1">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} size={17} strokeWidth={1.5} fill={star < review.rating ? "currentColor" : "none"} aria-hidden="true" />
                ))}
              </span>
            </div>
            <blockquote className="my-3 flex-1 whitespace-pre-line text-[15px] leading-[1.8]">{review.text}{review.excerpt ? "…" : ""}</blockquote>
            <div className="mt-2 flex items-center gap-3 border-t border-current/15 pt-4">
              <span aria-hidden="true" className="review-avatar grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold">{review.author.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span>
              <div><p className="text-sm font-semibold">{review.author}</p><p className="mt-1 text-xs opacity-75">{review.excerpt ? "Fragmento de su reseña en Google" : "Reseña en Google"}</p></div>
            </div>
          </li>
        ))}
      </ReviewsCarousel>
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-10">
        <p className="max-w-sm text-sm leading-6 text-[var(--text-secondary)]">Tu próxima buena historia puede empezar con un mensaje.</p>
        <WhatsAppButton message="¡Hola Cari! Vi las reseñas y quiero organizar una excursión. ¿Me ayudan?">Quiero vivir mi experiencia</WhatsAppButton>
      </div>
    </section>
  );
}
