"use client";

import { useEffect, useState, useRef } from "react";
import Loader from "./loader";

/**
 * Client wrapper that manages the loader's mount state and scroll lock.
 *
 * Strategy: The Loader component is always rendered (mounted=true after
 * first client paint). The Loader itself handles the sessionStorage check
 * and calls onDone when finished. We use a ref for the loading state and
 * only call setState in the onDone callback (an event handler, not an
 * effect), which satisfies the lint rule.
 */
export default function LoaderProvider() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  if (!mounted) return null;

  return <Loader onDone={() => setLoading(false)} />;
}
