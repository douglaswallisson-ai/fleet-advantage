import { useEffect, useRef } from "react";
import { NovaHomeMarkup } from "./NovaHomeMarkup";
import { initNovaHome } from "./nova-home-behaviors";

/** Página inicial nova (identidade 2026). Estilos em nova-home.css, sob a classe .ns. */
export function NovaHome() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return initNovaHome(ref.current);
  }, []);
  return (
    <div className="ns" ref={ref}>
      <NovaHomeMarkup />
    </div>
  );
}
