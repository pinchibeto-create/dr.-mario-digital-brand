import { useEffect, useState } from "react";
import {
  disableAnalytics,
  enableAnalytics,
  readAnalyticsPreference,
  storeAnalyticsPreference,
  trackContactClick,
} from "@/lib/analytics";

export function AnalyticsPreferences() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const preference = readAnalyticsPreference();
    if (preference === "granted") {
      enableAnalytics();
    } else if (preference === null) {
      setOpen(true);
    }
    document.addEventListener("click", trackContactClick, true);
    return () => document.removeEventListener("click", trackContactClick, true);
  }, []);

  function choose(preference: "granted" | "denied") {
    storeAnalyticsPreference(preference);
    setOpen(false);
    if (preference === "granted") enableAnalytics();
    else disableAnalytics();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-left text-xs text-stone/70 underline underline-offset-4 hover:text-white"
      >
        Preferencias de privacidad
      </button>
      {open && (
        <aside
          aria-labelledby="analytics-preferences-title"
          className="fixed inset-x-4 bottom-24 z-50 max-w-md rounded-xl border border-border bg-background p-4 text-primary shadow-xl sm:bottom-5 sm:left-5 sm:right-auto sm:p-5"
        >
          <h2 id="analytics-preferences-title" className="text-base font-semibold">
            Preferencias de medición
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Con tu permiso, usamos Google Analytics para conocer las visitas y los clics de
            contacto y medir nuestras campañas de Google Ads. No enviamos el contenido de
            mensajes ni datos clínicos. Puedes rechazar la medición y usar el sitio normalmente.
          </p>
          <a
            href="https://policies.google.com/technologies/partner-sites?hl=es"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-xs underline underline-offset-2"
          >
            Cómo utiliza Google los datos
          </a>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => choose("denied")}
              className="min-h-11 rounded-md border border-primary/30 px-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
            >
              Rechazar
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="min-h-11 rounded-md border border-primary/30 px-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
            >
              Aceptar
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
