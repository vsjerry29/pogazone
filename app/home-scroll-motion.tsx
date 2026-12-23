"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Discovery (#games): opposing header entrance + crisp card wipe
      gsap.from("#games .home-section-head h2", {
        x: -28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#games", start: "top 82%", once: true },
      });

      gsap.from("#games .home-filter, #games .home-discovery-controls", {
        x: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#games", start: "top 82%", once: true },
      });

      gsap.from("#games .home-experience", {
        clipPath: "inset(14% 0% 0% 0%)",
        scale: 0.97,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform,clipPath",
        scrollTrigger: { trigger: "#games .home-gallery", start: "top 85%", once: true },
      });

      // 2. About (#about): scrubbed horizontal heading drift + editorial text settle
      gsap.fromTo(
        "#about .home-about-layout h2",
        { x: -24 },
        {
          x: 18,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsap.from("#about .home-about-layout > div > *", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#about", start: "top 80%", once: true },
      });

      // 3. For every occasion (#events): horizontal clip wipe + alternating poster fan-in
      gsap.from("#events .home-section-head h2", {
        clipPath: "inset(0% 100% 0% 0%)",
        opacity: 0.4,
        duration: 0.85,
        ease: "power3.inOut",
        clearProps: "clipPath",
        scrollTrigger: { trigger: "#events", start: "top 82%", once: true },
      });

      gsap.from("#events .home-event-panel", {
        y: 38,
        rotation: (i: number) => (i % 2 === 0 ? -1.5 : 1.5),
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#events .home-event-panels", start: "top 84%", once: true },
      });

      // 4. How it works (#how-it-works): sequential step cadence
      gsap.from("#how-it-works .home-steps > li", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#how-it-works .home-steps", start: "top 82%", once: true },
      });

      // 5. Why Pogazone (#why-pogazone): horizontal row slide-ins
      gsap.from("#why-pogazone dl > div", {
        x: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#why-pogazone dl", start: "top 82%", once: true },
      });

      // 6. Machine sales (#puck): scrubbed dual-speed parallax depth
      const machines = gsap.utils.toArray<HTMLElement>("#puck .home-machine");
      machines.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: index % 2 === 0 ? 30 : -16 },
          {
            y: index % 2 === 0 ? -18 : 26,
            ease: "none",
            scrollTrigger: {
              trigger: "#puck",
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      gsap.from("#puck .home-machine-heading", {
        opacity: 0,
        x: -24,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#puck", start: "top 80%", once: true },
      });

      // 7. Service coverage (#coverage): monumental scale-and-settle heading
      gsap.from("#coverage .home-coverage-layout > div:first-child h2", {
        scale: 1.08,
        opacity: 0,
        duration: 0.85,
        transformOrigin: "left bottom",
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#coverage", start: "top 82%", once: true },
      });

      gsap.from("#coverage .home-coverage-layout > div:last-child", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#coverage", start: "top 82%", once: true },
      });

      // 8. Event agency partnerships (#agency-partnerships): clean upward curtain reveal
      gsap.from("#agency-partnerships .home-agency-layout > *", {
        clipPath: "inset(22% 0% 0% 0%)",
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,clipPath",
        scrollTrigger: { trigger: "#agency-partnerships", start: "top 82%", once: true },
      });

      // 9. Build your event (#booking): grounded blueprint lift
      gsap.from("#booking .home-booking-heading h2", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#booking", start: "top 82%", once: true },
      });

      gsap.from("#booking .home-booking-panel", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        delay: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#booking", start: "top 78%", once: true },
      });

      // 10. Gallery (#gallery): wave stagger with gentle scale settle
      const galleryItems = gsap.utils.toArray<HTMLElement>(
        "#gallery .gallery-grid > *, #gallery figure, #gallery button, #gallery a"
      ).filter(el => !el.closest(".home-section-head"));

      if (galleryItems.length) {
        gsap.from(galleryItems.slice(0, 12), {
          scale: 0.94,
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: { each: 0.05, from: "start" },
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: "#gallery", start: "top 80%", once: true },
        });
      }

      // 11. FAQ (#faq): crisp accordion row cascade
      gsap.from("#faq .home-faq-list details", {
        x: -18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: "#faq .home-faq-list", start: "top 84%", once: true },
      });

      // 12. Final CTA (.home-final): confident arrival
      gsap.from(".home-final h2", {
        scale: 0.95,
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".home-final", start: "top 84%", once: true },
      });

      gsap.from(".home-final .fold", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        delay: 0.16,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".home-final", start: "top 84%", once: true },
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
