import { useEffect, useState } from "react";

const preferenceKey = "brasilpizzas:store-motion";

/** Animations run on every device by default; the visitor can pause them with the ribbon button. */
export function useStoreMotion() {
  const [motionAllowed, setMotionAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(preferenceKey); } catch { /* Storage is optional. */ }
    setMotionAllowed(saved !== "reduced");
  }, []);
  useEffect(() => {
    if (motionAllowed === null) return;
    document.documentElement.dataset["motion"] = motionAllowed ? "full" : "reduced";
  }, [motionAllowed]);

  const toggleMotion = () => {
    const next = motionAllowed !== true;
    try { localStorage.setItem(preferenceKey, next ? "full" : "reduced"); } catch { /* Still works for this visit. */ }
    setMotionAllowed(next);
  };
  return { motionAllowed, toggleMotion };
}
