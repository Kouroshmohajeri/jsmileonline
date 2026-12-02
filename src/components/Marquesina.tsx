"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { LogoMarca } from "./LogoMarca";

export interface MarcaEnlace {
  slug: string;
  nombre: string;
  href: string;
}

/**
 * Carrusel infinito de logotipos en dos filas que van en sentidos opuestos.
 * Al hacer scroll se acelera y cambia de sentido con la rueda.
 * La fila que está bajo el ratón se detiene (solo con CSS), para poder elegir un logo con calma.
 * Con movimiento reducido se muestra como una rejilla fija.
 */
export function Marquesina({ filas, titulo }: { filas: MarcaEnlace[][]; titulo: string }) {
  const raiz = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anims = () => [...el.querySelectorAll<HTMLElement>(".marquesina__pista")].flatMap((p) => p.getAnimations());

    let ultimoY = window.scrollY;
    let objetivo = 1;
    let actual = 1;
    let sentido = 1;
    let raf = 0;

    const alScroll = () => {
      const dy = window.scrollY - ultimoY;
      ultimoY = window.scrollY;
      if (dy !== 0) sentido = dy > 0 ? 1 : -1;
      objetivo = 1 + Math.min(Math.abs(dy) * 0.12, 5);
    };
    const bucle = () => {
      actual += (objetivo - actual) * 0.08;
      objetivo += (1 - objetivo) * 0.05;
      const ritmo = Math.max(1, actual) * sentido;
      for (const a of anims()) if (Math.abs(a.playbackRate - ritmo) > 0.001) a.playbackRate = ritmo;
      el.style.setProperty("--vel", ((actual - 1) * sentido).toFixed(3));
      raf = requestAnimationFrame(bucle);
    };

    window.addEventListener("scroll", alScroll, { passive: true });
    raf = requestAnimationFrame(bucle);
    return () => {
      window.removeEventListener("scroll", alScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={raiz} className="marcas" aria-labelledby="marcas-titulo">
      <div className="container">
        <h2 id="marcas-titulo" className="marcas__titulo">{titulo}</h2>
      </div>
      {filas.map((fila, i) => (
        <div key={i} className={`marquesina${i % 2 ? " marquesina--inversa" : ""}`}>
          {[0, 1].map((copia) => (
            <ul key={copia} className="marquesina__pista" aria-hidden={copia === 1 || undefined}>
              {fila.map((m) => (
                <li key={m.slug}>
                  <Link href={m.href} className="marquesina__logo" tabIndex={copia === 1 ? -1 : undefined} aria-label={copia === 1 ? undefined : m.nombre}>
                    <LogoMarca slug={m.slug} nombre={m.nombre} />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </section>
  );
}
