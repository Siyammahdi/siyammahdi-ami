"use client";

import { useEffect, useState } from "react";
import Loader from "./loader";

/**
 * Client wrapper that manages the loader's mount state and scroll lock.
 * Rendered once in the root layout.
 */
export default function LoaderProvider() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  return <Loader onDone={() => setLoading(false)} />;
}
