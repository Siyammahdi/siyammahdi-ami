"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Premium blend-mode custom cursor with magnetic hover state.
 * Hidden on touch devices (CSS handles the media query).
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return;

    // Initial position off-screen so it doesn't flash at 0,0
    gsap.set([dot, outline], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(outline, "x", {
      duration: 0.6,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(outline, "y", {
      duration: 0.6,
      ease: "power3.out",
    });
    const xToDot = gsap.quickTo(dot, "x", {
      duration: 0.15,
      ease: "power3.out",
    });
    const yToDot = gsap.quickTo(dot, "y", {
      duration: 0.15,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      gsap.to([dot, outline], { opacity: 1, duration: 0.3 });
      xTo(e.clientX);
      yTo(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);
    };

    const onEnter = () => outline.classList.add("is-hovering");
    const onLeave = () => outline.classList.remove("is-hovering");

    const interactiveSelector =
      'a, button, [data-cursor="hover"], input, textarea, select, [role="button"]';

    const wireHover = () => {
      document
        .querySelectorAll(interactiveSelector)
        .forEach((el) => {
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
        });
    };

    window.addEventListener("mousemove", onMove);
    // Wire after first paint so dynamically added nodes (rare here) are caught
    const t = setTimeout(wireHover, 600);

    const onLeaveWindow = () =>
      gsap.to([dot, outline], { opacity: 0, duration: 0.3 });
    document.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document
        .querySelectorAll(interactiveSelector)
        .forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      clearTimeout(t);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={outlineRef} className="cursor-outline" aria-hidden />
    </>
  );
}
