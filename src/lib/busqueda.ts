import type { ResultadoBusqueda } from "./buscador";

/**
 * Búsqueda tolerante para el buscador de ofertas (se ejecuta en el navegador).
 * - Ignora mayúsculas y acentos, entiende sinónimos (tele → TV, internet → fibra, fútbol, luz...)
 *   y perdona erratas (netflis, dysney, vodafon...).
 * - Nunca devuelve una lista vacía: si nada coincide del todo, devuelve las ofertas más parecidas,
 *   y si tampoco hay parecidas, las más baratas.
 */

export type Modo = "exacto" | "parecido" | "sugerencia" | "baratas";

const SINONIMOS: Record<string, string[]> = {
  tv: ["tele", "television", "televisio", "canales", "series", "pelis", "peliculas", "plataformas"],
  fibra: ["internet", "wifi", "router", "fibra optica", "adsl"],
  movil: ["linea", "lineas", "telefono", "datos", "gigas", "tarifa movil", "smartphone"],
  futbol: ["liga", "laliga", "champions", "partidos", "deportes", "bar", "bares"],
  alarma: ["seguridad", "alarmas", "camaras", "camara", "robo", "vigilancia", "casa segura"],
  luz: ["electricidad", "energia", "factura", "corriente", "kwh"],
  gas: ["calefaccion", "butano"],
  ilimitados: ["ilimitado", "ilimitada", "ilimitadas", "infinitos", "sin limite", "sin limites"],
  prime: ["amazon", "amazon prime", "prime video"],
  hbo: ["max", "hbo max"],
  disney: ["disney+", "disney plus"],
  netflix: [],
  skyshowtime: ["sky", "showtime"],
  negocio: ["empresa", "autonomo", "local", "tienda", "oficina"],
  hogar: ["casa", "vivienda", "piso"],
  "segunda residencia": ["segunda vivienda", "apartamento", "verano"],
};

/** Palabras que no aportan nada a la búsqueda */
const VACIAS = new Set(["de", "la", "el", "los", "las", "y", "con", "para", "en", "un", "una", "mi", "que", "por", "al", "del", "quiero", "busco", "necesito", "oferta", "ofertas", "precio", "mes", "euros", "eur"]);

export function normalizar(t: string): string {
  return t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/(\d+)[,.](\d+)/g, "$1.$2")
    .replace(/(\d+)\s*(gb|mb|g|gigas?|megas?)\b/g, (_, n, u) => `${n}${u.startsWith("m") ? "mb" : "gb"}`)
    .replace(/\+/g, " plus ")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const palabras = (t: string) => normalizar(t).split(" ").filter((p) => p && !VACIAS.has(p));

/** Convierte cada palabra a su término canónico si es un sinónimo conocido */
const PARES = Object.entries(SINONIMOS)
  .flatMap(([canon, lista]) => lista.map((s) => [normalizar(s), canon] as const))
  .sort((a, b) => b[0].length - a[0].length);

/** Convierte cada palabra a su término canónico si es un sinónimo conocido (primero las frases más largas) */
function canonicas(consulta: string): string[] {
  let t = ` ${normalizar(consulta)} `;
  for (const [s, canon] of PARES) t = t.split(` ${s} `).join(` ${canon} `);
  return palabras(t);
}

/** Palabras que piden ordenar por precio */
const BARATO = new Set(["barato", "barata", "baratos", "baratas", "economico", "economica", "economicos", "low", "cost", "lowcost", "ahorro", "ahorrar", "minimo", "menos"]);

function distancia(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Puntos de una palabra buscada frente a las palabras de la oferta (0 = no aparece) */
function puntosPalabra(q: string, palabrasOferta: string[]): number {
  let mejor = 0;
  for (const w of palabrasOferta) {
    if (w === q) return 3;
    if (q.length >= 2 && w.startsWith(q)) mejor = Math.max(mejor, 2.5);
    else if (q.length >= 3 && w.includes(q)) mejor = Math.max(mejor, 2);
    else if (q.length >= 4) {
      const d = distancia(q, w.slice(0, q.length + 1));
      if (d <= 1 || (q.length >= 7 && d <= 2)) mejor = Math.max(mejor, 1.5);
    }
  }
  return mejor;
}

/** Parecido por trigramas, para cuando ninguna palabra coincide */
function trigramas(t: string): Set<string> {
  const s = `  ${t} `;
  const out = new Set<string>();
  for (let i = 0; i < s.length - 2; i++) out.add(s.slice(i, i + 3));
  return out;
}

const porPrecio = (a: ResultadoBusqueda, b: ResultadoBusqueda) => (a.precio ?? 999) - (b.precio ?? 999);
/** Las ofertas principales más baratas (sin líneas adicionales ni plataformas sueltas) */
const masBaratas = (indice: ResultadoBusqueda[], max: number) => {
  const principales = indice.filter((r) => !r.extra);
  return [...(principales.length ? principales : indice)].sort(porPrecio).slice(0, max);
};

export function buscar(consulta: string, indice: ResultadoBusqueda[], max = 8): { modo: Modo; resultados: ResultadoBusqueda[] } {
  const todas = canonicas(consulta);
  const barato = todas.some((p) => BARATO.has(p));
  const q = todas.filter((p) => !BARATO.has(p));
  const preparado = indice.map((r) => ({ r, w: palabras(`${r.texto} ${canonicasTexto(r.texto)}`) }));

  if (q.length === 0) return { modo: barato ? "baratas" : "sugerencia", resultados: masBaratas(indice, max) };

  const puntuados = preparado.map(({ r, w }) => {
    const pts = q.map((p) => puntosPalabra(p, w));
    return { r, total: pts.reduce((a, b) => a + b, 0), todas: pts.every((p) => p > 0), alguna: pts.some((p) => p > 0) };
  });

  const orden = (a: { total: number; r: ResultadoBusqueda }, b: { total: number; r: ResultadoBusqueda }) =>
    barato ? porPrecio(a.r, b.r) || b.total - a.total : b.total - a.total || porPrecio(a.r, b.r);
  // Si se pide lo más barato, deja fuera las líneas y plataformas sueltas (cuando hay ofertas completas)
  const sinExtras = <T extends { r: ResultadoBusqueda }>(l: T[]) => (barato && l.some((p) => !p.r.extra) ? l.filter((p) => !p.r.extra) : l);
  const exactos = sinExtras(puntuados.filter((p) => p.todas)).sort(orden);
  if (exactos.length) return { modo: "exacto", resultados: exactos.slice(0, max).map((p) => p.r) };

  const parciales = sinExtras(puntuados.filter((p) => p.alguna)).sort(orden);
  if (parciales.length) return { modo: "parecido", resultados: parciales.slice(0, max).map((p) => p.r) };

  // Ninguna palabra coincide: las ofertas cuyo texto se parece más, y si no, las más baratas
  const tq = trigramas(q.join(" "));
  const porParecido = preparado
    .map(({ r, w }) => {
      const tw = trigramas(w.join(" "));
      let comunes = 0;
      tq.forEach((t) => tw.has(t) && comunes++);
      return { r, s: comunes / tq.size };
    })
    .filter((p) => p.s >= 0.25)
    .sort((a, b) => b.s - a.s || porPrecio(a.r, b.r));
  if (porParecido.length) return { modo: "parecido", resultados: porParecido.slice(0, max).map((p) => p.r) };

  return { modo: "sugerencia", resultados: masBaratas(indice, max) };
}

/** Añade al texto de la oferta los términos canónicos (p. ej. «Movistar Plus+» también cuenta como «tv») */
function canonicasTexto(texto: string): string {
  const t = ` ${normalizar(texto)} `;
  return Object.entries(SINONIMOS)
    .filter(([canon, lista]) => t.includes(` ${normalizar(canon)} `) || lista.some((s) => t.includes(` ${normalizar(s)} `)))
    .map(([canon]) => canon)
    .join(" ");
}
