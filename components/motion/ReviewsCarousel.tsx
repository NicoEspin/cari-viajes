"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ReviewsCarousel({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const viewport = root.querySelector<HTMLElement>("[data-reviews-viewport]")!;
    const track = root.querySelector<HTMLElement>("[data-reviews-track]")!;
    const group = root.querySelector<HTMLElement>("[data-reviews-group]")!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let visible = false;
    let tween: ReturnType<typeof import("gsap").default.to> | undefined;
    let resize: ResizeObserver | undefined;

    const sync = () => {
      tween?.paused(!visible || document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(viewport);
    document.addEventListener("visibilitychange", sync);

    void import("gsap").then(({ default: gsap }) => {
      if (disposed) return;
      const measure = () => {
        const progress = tween?.progress() ?? 0;
        tween?.kill();
        tween = undefined;
        delete root.dataset.animated;
        gsap.set(track, { clearProps: "transform" });
        if (motion.matches) return;
        root.dataset.animated = "true";
        viewport.scrollLeft = 0;
        const distance = group.getBoundingClientRect().width;
        if (!distance) return;
        // Constant pixel speed: roughly one card every 9–11 seconds.
        const pixelsPerSecond = window.matchMedia("(max-width: 767px)").matches ? 32 : 40;
        tween = gsap.fromTo(track, { x: 0 }, { x: -distance, duration: distance / pixelsPerSecond, ease: "none", repeat: -1, paused: true });
        tween.progress(progress);
        sync();
      };
      resize = new ResizeObserver(measure);
      resize.observe(group);
      motion.addEventListener("change", measure);
      measure();
      removeMotionListener = () => motion.removeEventListener("change", measure);
    });
    let removeMotionListener = () => {};

    return () => {
      disposed = true;
      observer.disconnect();
      resize?.disconnect();
      tween?.revert();
      delete root.dataset.animated;
      removeMotionListener();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={rootRef} className="reviews-carousel my-10 md:my-14" role="region" aria-roledescription="carrusel" aria-label="Reseñas de viajeros en Google">
      <div className="reviews-viewport" data-reviews-viewport>
        <div className="reviews-track" data-reviews-track>
          <ul className="reviews-group" data-reviews-group>{children}</ul>
          <ul className="reviews-group reviews-duplicate" aria-hidden="true" inert>{children}</ul>
        </div>
      </div>
    </div>
  );
}
