import { Logo } from "./Logo";

/**
 * Preloader de ~1,2 s, solo con CSS (transform + opacity).
 * - Aparece solo en la primera carga de cada visita (ver PRELOADER_SCRIPT, abajo).
 * - Sin JavaScript también termina solo; con movimiento reducido no aparece.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader__logo">
        <Logo id="pl" />
      </div>
      <span className="preloader__barra" />
    </div>
  );
}

/**
 * Se ejecuta antes del primer pintado: el preloader solo aparece en la primera
 * carga de cada visita (pestaña). Para verlo en todas las cargas, borra este script del layout.
 */
export const PRELOADER_SCRIPT =
  "try{var d=document.documentElement;if(sessionStorage.getItem('js-pl'))d.classList.add('pl-visto');sessionStorage.setItem('js-pl','1')}catch(e){}";
