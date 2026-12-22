"use client";

import { useLayoutEffect, useRef } from "react";
import { FoosBall } from "./foos-ball";

export function PlaygroundIntro() {
  const overlay = useRef<HTMLDivElement>(null);
  const skip = useRef<() => void>(() => {});
  useLayoutEffect(() => {
    const root = document.documentElement;
    const layer = overlay.current;
    if (!layer || !root.classList.contains("pg-intro-pending")) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const previous = document.activeElement as HTMLElement | null;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      motion.removeEventListener("change", onMotion);
      cleanup?.();
      delete layer.dataset.revealed;
      root.classList.remove("pg-intro-pending", "pg-intro-running", "pg-intro-short", "pg-intro-logo-landed");
      try { sessionStorage.setItem("pogazone-first-move", "1"); } catch {}
      if (previous && previous !== document.body && previous.isConnected) previous.focus({ preventScroll: true });
    };
    const onResize = () => finish();
    const onScroll = () => finish();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    const onMotion = () => { if (motion.matches) finish(); };
    skip.current = finish;
    window.addEventListener("resize", onResize, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true, once: true });
    window.addEventListener("keydown", onKey);
    motion.addEventListener("change", onMotion);
    layer.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });

    async function start() {
      const [module] = await Promise.all([
        import("gsap"),
        Promise.race([document.fonts.ready, new Promise(resolve => window.setTimeout(resolve, 300))]),
      ]);
      if (cancelled || !root.classList.contains("pg-intro-pending")) { finish(); return; }
      const gsap = module.gsap;
      const logo = layer.querySelector<HTMLElement>(".pg-intro-logo");
      const ball = layer.querySelector<HTMLElement>(".pg-intro-ball");
      const nav = document.querySelector<HTMLElement>(".site-header .wordmark img");
      const stop = document.querySelector<SVGElement>(".pg-stop .pg-foos-ball");
      const hero = layer.closest(".playground-hero");
      if (!logo || !ball || !nav || !stop || !hero) { finish(); return; }

      const w = innerWidth, h = innerHeight, portrait = w <= 700;
      const b = ball.getBoundingClientRect(), l = logo.getBoundingClientRect();
      const n = nav.getBoundingClientRect(), dot = stop.getBoundingClientRect();
      const endX = w * (portrait ? .8 : .73), trackY = h * (portrait ? .56 : .62);
      const centreX = (r: DOMRect) => r.left + r.width / 2;
      const centreY = (r: DOMRect) => r.top + r.height / 2;
      const context = gsap.context(() => {
        const lines = hero.querySelectorAll(".pg-heading h1 > span");
        const stopWrap = hero.querySelector(".pg-stop");
        const foos = hero.querySelector('[data-kind="foosball"] .pg-art-button');
        const baton = hero.querySelector('[data-kind="baton"] .pg-art-button');
        const magnet = hero.querySelector('[data-kind="magnet"] .pg-magnet-fan');
        const labels = hero.querySelectorAll(".pg-object-label,.pg-play-link,.pg-hint,.pg-intro,.pg-convert,.pg-tabs");
        const grounds = hero.querySelectorAll(".pg-ground");
        gsap.set(lines[0], { clipPath: "inset(0 100% 0 0)" });
        gsap.set(lines[1], { clipPath: "inset(100% 0 0 0)" });
        gsap.set(stopWrap, { opacity: 0 });
        gsap.set(foos, { x: portrait ? 0 : -24, opacity: 0 });
        gsap.set(baton, { y: 24, opacity: 0 });
        gsap.set(magnet, { rotateY: 80 });
        gsap.set(magnet, { opacity: 0 });
        gsap.set(grounds, { opacity: 0 });
        gsap.set(labels, { opacity: 0 });
        root.classList.add("pg-intro-running");
        const tl = gsap.timeline({ onComplete: finish });
        if (root.classList.contains("pg-intro-short")) tl.timeScale(2.8);
        tl.to(ball, { x: endX - centreX(b), rotation: 500, duration: .4, ease: "power2.inOut" }, 0)
          .to(layer.querySelector(".pg-intro-wash"), { clipPath: `circle(${Math.hypot(w, h) * 1.15}px at ${endX}px ${trackY}px)`, duration: .43, ease: "power2.inOut" }, .38)
          .set(layer.querySelectorAll(".pg-intro-dark,.pg-intro-wash,.pg-intro-track,.pg-intro-skip"), { visibility: "hidden" }, .82)
          .call(() => { layer.dataset.revealed = "true"; }, [], .82)
          .to(logo, { x: centreX(n) - centreX(l), y: centreY(n) - centreY(l), scale: n.width / l.width, duration: .5, ease: "power2.inOut" }, .8)
          .set(logo, { visibility: "hidden" }, 1.3)
          .call(() => root.classList.add("pg-intro-logo-landed"), [], 1.3)
          .to(lines, { clipPath: "inset(0 0 0 0)", duration: .42, stagger: .07, ease: "power3.out" }, .82)
          .to(ball, { x: centreX(dot) - centreX(b), y: centreY(dot) - centreY(b), scale: dot.width / b.width, rotation: 700, duration: .55, ease: "power2.inOut" }, .96)
          .set(stopWrap, { opacity: 1 }, 1.51)
          .set(ball, { visibility: "hidden" }, 1.51)
          .to(foos, { x: 0, opacity: 1, duration: .48, ease: "power3.out" }, 1.42)
          .to(baton, { y: 0, opacity: 1, duration: .48, ease: "power3.out" }, 1.47)
          .to(magnet, { rotateY: 0, duration: .45, ease: "power2.out" }, 1.5)
          .to(magnet, { opacity: 1, duration: .2, ease: "power2.out" }, 1.5)
          .to(grounds, { opacity: .19, duration: .4, ease: "power2.out" }, 1.48)
          .to(labels, { opacity: 1, duration: .22, stagger: .012 }, 1.62);
      }, layer);
      cleanup = () => context.revert();
    }
    void start().catch(finish);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      motion.removeEventListener("change", onMotion);
      cleanup?.();
      delete layer.dataset.revealed;
      root.classList.remove("pg-intro-pending", "pg-intro-running", "pg-intro-short", "pg-intro-logo-landed");
      cancelled = true;
    };
  }, []);

  return <div className="pg-intro-overlay" ref={overlay} onKeyDown={event => {
    if (event.key === "Escape" || event.key === "Tab") { event.preventDefault(); skip.current(); }
  }}>
    <div className="pg-intro-dark" /><div className="pg-intro-wash" /><div className="pg-intro-track" />
    <div className="pg-intro-logo"><img src="/media/pogazone-wordmark-alpha.webp" alt="" width="960" height="209" /></div>
    <div className="pg-intro-ball"><FoosBall /></div>
    <button type="button" className="pg-intro-skip" onClick={() => skip.current()}>Skip intro</button>
  </div>;
}
