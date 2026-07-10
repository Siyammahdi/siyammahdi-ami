"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Loader from "./loader";

/**
 * Client wrapper that manages the loader's mount state and scroll lock.
 *
 * Uses useSyncExternalStore to avoid the setState-in-effect lint rule
 * for the mounted check. The loading state is only updated via the
 * onDone callback (an event handler), not in an effect.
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
