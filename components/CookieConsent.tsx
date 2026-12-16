"use client";

import { useEffect, useState } from "react";

const KEY = "analytics-consent";
const CLARITY_ID = "v5uz6y7t6t";

function loadClarity() {
  if (document.getElementById("clarity-script")) return;
  const s = document.createElement("script");
  s.id = "clarity-script";
  s.async = true;
  s.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
  document.head.appendChild(s);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved === "granted") loadClarity();
    else if (saved === null) setVisible(true);
  }, []);

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    if (value === "granted") loadClarity();
    setVisible(false);
  }

  if (!visible) return null;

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
