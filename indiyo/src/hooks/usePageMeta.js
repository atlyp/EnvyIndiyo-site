import { useEffect } from "react";

/** Sets the document title (and description, if given) for a page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — INDIYO` : "INDIYO — Official Site";
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}
