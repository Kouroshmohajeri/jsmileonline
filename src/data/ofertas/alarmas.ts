import type { Detalle, GrupoOfertas, Oferta } from "../tipos";

/**
 * ALARMAS: kit básico para casa de cada compañía.
 * Precios orientativos consultados el 1 de diciembre de 2026 en las webs de las compañías
 * y en comparadores (Selectra, Movistar.es). Las promociones cambian a menudo: revísalos.
 */

const detectores = (v: string): Detalle => ({ etiqueta: "Detectores", valor: v });
const permanencia = (v: string): Detalle => ({ etiqueta: "Permanencia", valor: v });
const incluye = (v: string): Detalle => ({ etiqueta: "Incluye", valor: v });

export const ALARMAS_VIGENCIA = "Precios orientativos a 1 de diciembre de 2026. Te confirmamos el precio exacto para tu casa.";

export const ALARMAS_GRUPOS: GrupoOfertas[] = [{ id: "hogar", titulo: "Alarma básica para casa", corto: "Para casa" }];

const INSTALACION = "Instalación y equipo";

export const ALARMAS_OFERTAS: Record<string, Oferta[]> = {
  segurma: [
    {
      id: "segurma-tranquilidad-hogar", grupo: "hogar", producto: "hogar", nombre: "Tranquilidad Hogar",
      precioMensual: 24.5, precioNota: "12 meses, luego 43,90 €",
      detalles: [detectores("3"), permanencia("24 meses"), incluye("2 fotodetectores y 1 detector de movimiento")],
      etiquetas: [`${INSTALACION} gratis`],
      condiciones: "Conexión a central receptora con aviso a la policía.",
    },
  ],
  "3d-seguridad": [
    {
      id: "3d-alarma-esencial", grupo: "hogar", producto: "hogar", nombre: "3D Alarma Esencial",
      precioMensual: 20, precioNota: "12 meses",
      detalles: [detectores("3"), incluye("2 detectores antimascota, 1 magnético o detector, sirena interior, mando y app")],
      etiquetas: ["Prueba 1 mes"],
      condiciones: "Precio desde; te lo confirmamos según tu vivienda.",
    },
  ],
  verisure: [
    {
      id: "verisure-hogar", grupo: "hogar", producto: "hogar", nombre: "Alarma Verisure para casa",
      precioMensual: null,
      detalles: [incluye("Kit a medida tras un estudio de seguridad gratuito de tu vivienda")],
      condiciones: "Verisure no publica tarifas cerradas: el precio depende del estudio de tu casa. Te lo pedimos sin compromiso.",
    },
  ],
  adt: [
    {
      id: "adt-kit-basic", grupo: "hogar", producto: "hogar", nombre: "Kit Basic",
      precioMensual: 19.9, precioNota: "4 meses, luego 42,35 €",
      detalles: [detectores("3"), permanencia("24 meses"), incluye("1 fotodetector, 1 detector de movimiento y 1 magnético")],
      etiquetas: [`${INSTALACION} incluidos`],
      condiciones: "Pensado para pisos. Hay kits Standard y Advance para áticos, bajos y chalets.",
    },
  ],
  prosegur: [
    {
      id: "prosegur-superseguridad-hogar", grupo: "hogar", producto: "hogar", nombre: "Alarma SuperSeguridad Hogar",
      precioMensual: 44.9, precioNota: "antes 48,90 €",
      detalles: [detectores("3"), permanencia("24 meses")],
      etiquetas: ["Instalación gratis"],
      condiciones: "Movistar Prosegur Alarmas. Se puede ampliar con packs de vídeo, exteriores o mascotas.",
    },
  ],
};
