export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipluma-chat";

export const OPEN_CHAT_EVENT = "mipluma-open-chat";
export const PREFILL_COMPAT_EVENT = "mipluma-prefill-compat";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCompatibility(preset?: { brand?: string; query?: string }) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_COMPAT_EVENT, { detail: preset }));
  }
  const el = document.getElementById("compatibilidad");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/compatibilidad/";
  }
}
