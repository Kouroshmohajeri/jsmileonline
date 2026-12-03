const Module = require("module"); const path = require("path");
const OUT = process.argv[2];
const orig = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) { if (req.startsWith("@/")) req = path.join(OUT, req.slice(2)); return orig.call(this, req, ...rest); };
const { SERVICIOS } = require(path.join(OUT, "data/index.js"));
const { CODIGO_SERVICIO } = require(path.join(OUT, "config/mensajes.js"));
const { SUMINISTROS } = require(path.join(OUT, "data/index.js"));
const cod = (s) => (s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toUpperCase();
const out = { servicios: [], ofertas: [], suministros: SUMINISTROS.map((s) => [cod(s), s]) };
for (const s of SERVICIOS) {
  out.servicios.push({ slug: s.slug, codigo: CODIGO_SERVICIO[s.slug], nombre: s.nombre, productos: s.productos.map((p) => [cod(p.id), p.nombre]), companias: s.companias.map((c) => [cod(c.slug), c.nombre]) });
  for (const c of s.companias) for (const o of c.ofertas) out.ofertas.push({ s: s.nombre, c: c.nombre, id: cod(o.id), n: o.nombre ?? o.titulo, p: o.precioMensual, f: !!o.pideFactura });
}
console.log(JSON.stringify(out));
