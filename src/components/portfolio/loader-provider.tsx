"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Loader from "./loader";

/**
 * Client wrapper that manages the loader's mount state and scroll lock.
 *
 * The loader plays on EVERY page load — initial visit, page navigation,
 * and reloads. This ensures a consistent loading experience everywhere.
 * The Loader itself calls onDone when its animation completes.
 */
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function LoaderProvider() {
  const mounted = useMounted();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  if (!mounted) return null;

  return <Loader onDone={() => setLoading(false)} />;
}
