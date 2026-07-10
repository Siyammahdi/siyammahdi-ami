"use client";

import { useEffect, useState } from "react";
import Loader from "./loader";

/**
 * Client wrapper that manages the loader's mount state and scroll lock.
 *
 * The loader renders IMMEDIATELY on first paint (even during SSR) so the
 * user sees the loading screen from the very first frame — never the
 * raw website content. The Loader calls onDone when its animation
 * completes, which hides it.
 *
 * Strategy: The Loader component is always rendered. It starts visible
 * and animates itself away. We use a CSS-only initial state (the loader
 * covers the screen with z-index 9999) so there's no flash of content
 * before React hydrates.
 */
export default function LoaderProvider() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  return <Loader onDone={() => setLoading(false)} />;
}
