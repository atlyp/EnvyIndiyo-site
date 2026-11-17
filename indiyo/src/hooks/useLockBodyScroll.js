import { useEffect } from "react";

/** Locks page scroll while `active` is true and closes on Escape. */
export function useLockBodyScroll(active, onEscape) {
  useEffect(() => {
    if (!active) return;
    document.body.classList.add("lock-scroll");
    const onKey = (e) => e.key === "Escape" && onEscape?.();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("lock-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onEscape]);
}
