"use client";
import { CONSENTIMIENTO, EVENTO_CONSENTIMIENTO, PIXEL_ID } from "@/lib/pixel";

/** En el pie: vuelve a mostrar el aviso de cookies para cambiar la elección. */
export default function PreferenciasCookies() {
  if (!PIXEL_ID) return null;
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENTIMIENTO);
        } catch {}
        window.dispatchEvent(new Event(EVENTO_CONSENTIMIENTO));
      }}
      className="hover:text-white"
    >
      Cookies
    </button>
  );
}
