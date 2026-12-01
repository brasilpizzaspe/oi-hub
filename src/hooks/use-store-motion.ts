import { useEffect } from "react";

/** Animations remain enabled across devices; the ribbon has no pause control. */
export function useStoreMotion() {
  useEffect(() => {
    document.documentElement.dataset["motion"] = "full";
    try { localStorage.removeItem("brasilpizzas:store-motion"); } catch { /* Storage is optional. */ }
  }, []);
  return { motionAllowed: true as const };
}
