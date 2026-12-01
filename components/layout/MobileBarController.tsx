"use client";

import { useEffect } from "react";

/**
 * Shows the phone booking bar once the page has scrolled past --bar-reveal
 * (its sentinel has left the top of the screen) and hides it while the
 * on-screen keyboard is open, so it never floats over a form field. It only
 * flips `data-shown` (and `inert` while hidden); the slide is CSS.
 */
export function MobileBarController() {
  useEffect(() => {
    const bar = document.getElementById("mobile-bar");
    const sentinel = document.querySelector("[data-bar-sentinel]");
    if (!bar || !sentinel) return;
    let past = false;
    let keyboard = false;
    const apply = () => {
      const show = past && !keyboard;
      bar.toggleAttribute("data-shown", show);
      bar.inert = !show;
    };
    const io = new IntersectionObserver(([entry]) => {
      past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      apply();
    });
    io.observe(sentinel);
    // Keyboard open: the visible area is much shorter than the window (pinch zoom is not).
    const vv = window.visualViewport;
    const onResize = () => {
      keyboard = !!vv && window.innerHeight - vv.height * vv.scale > 150;
      apply();
    };
    vv?.addEventListener("resize", onResize);
    onResize();
    return () => {
      io.disconnect();
      vv?.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
