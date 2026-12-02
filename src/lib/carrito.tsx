"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/** Una oferta guardada en la selección del cliente */
export interface ItemCarrito {
  id: string;
  nombre: string;
  compania: string;
  companiaSlug: string;
  servicio: string;
  /** €/mes; null si la oferta no tiene precio publicado */
  precio: number | null;
  /** La oferta se calcula con la factura del cliente */
  pideFactura?: boolean;
}

interface Carrito {
  items: ItemCarrito[];
  tiene: (id: string) => boolean;
  alternar: (item: ItemCarrito) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  /** Última oferta añadida (para el aviso "Añadido al carrito"); se limpia sola */
  aviso: { item: ItemCarrito; id: number } | null;
  cerrarAviso: () => void;
}

const CLAVE = "js-carrito";
const Contexto = createContext<Carrito | null>(null);

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [cargado, setCargado] = useState(false);
  const [aviso, setAviso] = useState<Carrito["aviso"]>(null);

  useEffect(() => {
    try {
      const v = localStorage.getItem(CLAVE);
      if (v) setItems(JSON.parse(v) as ItemCarrito[]);
    } catch {}
    setCargado(true);
  }, []);

  useEffect(() => {
    if (!cargado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {}
  }, [items, cargado]);

  const tiene = useCallback((id: string) => items.some((x) => x.id === id), [items]);
  const alternar = useCallback((item: ItemCarrito) => {
    setItems((xs) => {
      if (xs.some((x) => x.id === item.id)) return xs.filter((x) => x.id !== item.id);
      setAviso({ item, id: Date.now() });
      return [...xs, item];
    });
  }, []);
  const cerrarAviso = useCallback(() => setAviso(null), []);
  const quitar = useCallback((id: string) => setItems((xs) => xs.filter((x) => x.id !== id)), []);
  const vaciar = useCallback(() => setItems([]), []);

  const valor = useMemo(
    () => ({ items, tiene, alternar, quitar, vaciar, aviso, cerrarAviso }),
    [items, tiene, alternar, quitar, vaciar, aviso, cerrarAviso],
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useCarrito(): Carrito {
  const c = useContext(Contexto);
  if (!c) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  return c;
}

export const totalCarrito = (items: ItemCarrito[]) => items.reduce((t, x) => t + (x.precio ?? 0), 0);
