"use client";

import { useEffect } from "react";

export default function ForceTopOnLoad() {
  useEffect(() => {
    // Never touch document.documentElement.style — that causes SSR hydration mismatch.
    // Use only window.scrollTo which is safe and doesn't affect React's virtual DOM.
    const jump = () => window.scrollTo(0, 0);

    jump();                               // immediate
    const t1 = setTimeout(jump, 0);      // after sync tasks
    const t2 = setTimeout(jump, 100);    // after Next.js router scroll restore
    const t3 = setTimeout(jump, 300);    // safety net

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return null;
}
