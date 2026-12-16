"use client";

import { useEffect, useSyncExternalStore } from "react";

const KEY = "analytics-consent";
const EVENT = "analytics-consent-change";
const CLARITY_ID = "v5uz6y7t6t";

type Consent = "granted" | "denied" | "unset";

function loadClarity() {
  if (document.getElementById("clarity-script")) return;
  const s = document.createElement("script");
  s.id = "clarity-script";
  s.async = true;
  s.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
  document.head.appendChild(s);
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

function getSnapshot(): Consent {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    return "denied";
  }
}

// En el servidor no se muestra nada: el banner aparece tras hidratar.
function getServerSnapshot(): Consent {
  return "denied";
}

export default function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const production = process.env.NODE_ENV === "production";

  useEffect(() => {
    if (production && consent === "granted") loadClarity();
  }, [production, consent]);

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }

  if (!production || consent !== "unset") return null;

  return (
    <div className="cookie-banner" role="dialog" aria-label="Preferencias de analítica">
      <p>Uso analítica anónima (Microsoft Clarity) para mejorar la web. Solo se activa si aceptas.</p>
      <div>
        <button type="button" onClick={() => choose("denied")}>Rechazar</button>
        <button type="button" className="accept" onClick={() => choose("granted")}>Aceptar</button>
      </div>
    </div>
  );
}
