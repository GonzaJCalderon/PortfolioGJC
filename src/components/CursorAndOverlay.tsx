'use client';
import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LOADER_SESSION_KEY = 'gjc_loader_seen';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const counterRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ── 1. LENIS SMOOTH SCROLL ──
    let lenis: Lenis | undefined;
    let tickerCb: ((time: number) => void) | undefined;
    (async () => {
      const { default: LenisCtor } = await import('lenis');
      const instance = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis = instance;
      instance.on('scroll', ScrollTrigger.update);
      tickerCb = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    })();

    // ── 2. ANIMACIÓN DE APERTURA (ágil ~1s, solo 1 vez por sesión) ──
    const counter = counterRef.current;
    const loader = loaderRef.current;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
      if (!alreadySeen) sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen && loader) {
      loader.style.display = 'none';
    } else {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 100,
        duration: 0.75,
        ease: 'power2.inOut',
        delay: 0.05,
        onUpdate() {
          if (counter) counter.textContent = String(Math.round(obj.val)).padStart(3, '0');
        },
        onComplete() {
          const tl = gsap.timeline();
          tl.to('.loader-top', {
            yPercent: -100,
            duration: 0.55,
            ease: 'power4.inOut',
          }, 0)
            .to('.loader-bottom', {
              yPercent: 100,
              duration: 0.55,
              ease: 'power4.inOut',
            }, 0)
            .set(loader, {
              pointerEvents: 'none',
              display: 'none',
            }, 0.55);
        },
      });
    }

    // ── 3. CUSTOM CURSOR (solo desktop con puntero fino) ──
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let rafId: number | null = null;
    let onMouseMove: ((e: MouseEvent) => void) | undefined;
    let onMouseOver: ((e: MouseEvent) => void) | undefined;
    let onMouseOut: ((e: MouseEvent) => void) | undefined;

    if (isDesktopPointer) {
      const cur = document.getElementById('cur');
      const curf = document.getElementById('cur-f');
      let mx = 0, my = 0, fx = 0, fy = 0;

      onMouseMove = (e: MouseEvent) => {
        mx = e.clientX;
        my = e.clientY;
        gsap.set(cur, { x: mx, y: my });
      };
      const raf = () => {
        fx += (mx - fx) * 0.12;
        fy += (my - fy) * 0.12;
        gsap.set(curf, { x: fx, y: fy });
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
      window.addEventListener('mousemove', onMouseMove);

      // Delegación para que funcione también en modales y elementos dinámicos
      onMouseOver = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest('a, button, [role="button"]')) {
          cur?.classList.add('big');
        }
      };
      onMouseOut = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest('a, button, [role="button"]')) {
          cur?.classList.remove('big');
        }
      };
      document.addEventListener('mouseover', onMouseOver);
      document.addEventListener('mouseout', onMouseOut);
    }

    // ── 4. PROGRESS BAR ──
    const bar = document.getElementById('progress-bar');
    const onScroll = () => {
      if (!bar) return;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (tickerCb) gsap.ticker.remove(tickerCb);
      lenis?.destroy();
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (onMouseMove) window.removeEventListener('mousemove', onMouseMove);
      if (onMouseOver) document.removeEventListener('mouseover', onMouseOver);
      if (onMouseOut) document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('scroll', onScroll);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* ── LOADER OVERLAY (dos paneles que se separan) ── */}
      <div
        ref={loaderRef}
        className="fixed inset-0 z-[9990] pointer-events-auto flex flex-col"
      >
        {/* Panel superior (mitad de pantalla) */}
        <div className="loader-top relative flex-1 bg-bgDark flex flex-col items-start justify-end px-8 md:px-14 pb-6 overflow-hidden">
          {/* Nombre + cargo como en el original */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-black uppercase tracking-[0.5em] text-brand">Gonzalo Calderón</span>
            <span className="text-[11px] font-black uppercase tracking-[0.5em] text-textMuted">Desarrollador Full Stack</span>
          </div>
        </div>

        {/* Panel inferior (mitad de pantalla) */}
        <div className="loader-bottom relative flex-1 bg-bgDark flex flex-col items-end justify-start px-8 md:px-14 pt-6 overflow-hidden">
          {/* Contador estilo Patrick David */}
          <div className="flex items-baseline gap-2">
            <span
              ref={counterRef}
              className="text-[8rem] md:text-[12rem] font-black tabular-nums leading-none text-textMain/10 select-none"
              aria-hidden
            >000</span>
          </div>
        </div>

        {/* Línea separadora central */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-px h-px bg-white/10" />
      </div>

      {/* ── CUSTOM CURSOR ── */}
      <div id="cur" />
      <div id="cur-f" />

      {/* ── CONTENIDO ── */}
      {children}
    </>
  );
}
