"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/**
 * Clearance for the floating navbar — and the page's shortcut bar when it has
 * one — so an anchored heading is never hidden behind the chrome. The heights
 * come from the --nav-h / --subnav-h tokens in globals.css.
 */
export function headerOffset() {
  if (typeof window === "undefined") return 0;
  const styles = getComputedStyle(document.documentElement);
  const rem = parseFloat(styles.fontSize) || 16;
  const px = (name: string, fallback: number) => {
    const raw = styles.getPropertyValue(name).trim();
    const n = parseFloat(raw);
    if (!n) return fallback;
    return raw.endsWith("rem") ? n * rem : n;
  };
  const nav = px("--nav-h", 88);
  const sub = document.querySelector("[data-subnav]") ? px("--subnav-h", 52) : 0;
  return nav + sub + 1.5 * rem;
}

/**
 * Shared accessor so other components (Back to Top, anchors) can drive scroll.
 * Anything that moves the page must go through here: Lenis keeps its own
 * scroll target and will pull the page back to it, so a native scrollIntoView
 * gets undone and the visitor lands somewhere else entirely.
 */
export function scrollToTarget(
  target: number | string,
  { offset = 0, immediate = false }: { offset?: number; immediate?: boolean } = {},
) {
  if (scrollLocks.size) {
    pendingScroll = () => scrollToTarget(target, { offset, immediate });
    return;
  }
  if (lenisInstance) {
    const lenis = lenisInstance;
    // Lenis caches how far the page can scroll, and after a route change it
    // still holds the previous page's figure until its own observer catches
    // up. A landing on /services from the shorter /contact was clamped to
    // the contact page's height and stopped thousands of pixels short of the
    // anchor. Measure the page as it is now before moving.
    lenis.resize();
    lenis.scrollTo(target, {
      duration: 1.2,
      offset,
      immediate,
      // Lazy images and fonts can change the page's height during the
      // glide; re-measure on arrival and settle on the exact spot.
      onComplete: () => {
        if (typeof target !== "string") return;
        const el = document.querySelector(target);
        if (!el) return;
        const miss = el.getBoundingClientRect().top + offset;
        if (Math.abs(miss) > 2) lenis.scrollTo(target, { offset, duration: 0.45 });
      },
    });
    return;
  }
  if (typeof window === "undefined") return;
  const el = typeof target === "string" ? document.querySelector(target) : null;
  const base =
    typeof target === "number" ? target : el ? el.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({
    top: base + offset,
    behavior: immediate || prefersReducedMotion() ? "auto" : "smooth",
  });
}

/**
 * Who is holding the page still. The page scrolls again only when nobody is.
 *
 * This was a single on/off switch, so whichever overlay let go last decided
 * for all of them: the entrance screen finishing a moment after the enquiry
 * drawer opened switched scrolling back on behind the open drawer, and the
 * navbar re-asserting "menu closed" did the same to the photo viewer. Each
 * caller now names itself and only ever releases its own hold.
 */
const scrollLocks = new Set<string>();

/**
 * A scroll asked for while the page is held still. Lenis ignores scrollTo
 * while it is stopped, and the requests that arrive then are real: a section
 * link tapped in the open mobile menu asks for its anchor a moment before the
 * menu closes and lets go, and an anchor in the address bar is landed while
 * the entrance screen still holds the page. Each was silently dropped — the
 * address changed and the page stayed where it was. The latest request is
 * kept and carried out as soon as the last hold is released.
 */
let pendingScroll: (() => void) | null = null;

/** Freezes scrolling while an overlay owns the screen. */
export function setScrollLocked(locked: boolean, owner: string) {
  if (typeof document === "undefined") return;
  if (locked) scrollLocks.add(owner);
  else scrollLocks.delete(owner);
  if (scrollLocks.size) {
    lenisInstance?.stop();
    document.body.style.overflow = "hidden";
  } else {
    lenisInstance?.start();
    document.body.style.overflow = "";
    const run = pendingScroll;
    pendingScroll = null;
    // Next frame, so whatever was holding the page (the menu sheet) has
    // left the layout before the target is measured.
    if (run) requestAnimationFrame(run);
  }
}

/** Hard reset to the top, used between page transitions. */
export function jumpToTop() {
  if (scrollLocks.size) {
    pendingScroll = jumpToTop;
    return;
  }
  lenisInstance?.scrollTo(0, { immediate: true });
  if (typeof window !== "undefined") window.scrollTo(0, 0);
}

/**
 * Inertial scrolling, wired into the GSAP ticker so ScrollTrigger and Lenis
 * share a single rAF loop. Disabled outright under reduced-motion.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  /**
   * Every page opens at its top.
   *
   * Two things put a visitor back where they left off. The browser restores
   * the old offset itself on a history move, and Safari — on an iPad or a
   * Mac — does so after the new page has painted, so resetting once is not
   * enough. And the reset this site had ran only when the page-transition
   * curtain had covered the screen, which leaves every other route change —
   * back, forward, a restore from the back/forward cache — untouched.
   *
   * So: tell the browser not to restore (scrollRestoration), reset on every
   * change of path rather than only the curtained ones, and reset again on
   * the next frame and shortly after, which is what beats Safari putting the
   * old offset back. A link carrying a hash is left alone — PageTransition
   * lands those on their anchor.
   */
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  /**
   * Arriving straight at an anchor — /gallery#head-office typed, pasted or
   * followed from outside the site.
   *
   * The browser jumps to the anchor before the pictures below the fold have
   * loaded, so every section is still the height of an empty frame when the
   * scroll triggers take their measurements. They therefore believe the
   * sections now on screen are far below it, and the reveals that should
   * have fired never do: the page is left sitting at the anchor with most of
   * its content at opacity 0, which reads as a page that never finished
   * loading. The jump itself is lost too, because the real position of the
   * anchor moves as those images arrive.
   *
   * So once things have settled: measure again, which fires the reveals for
   * whatever is actually in view, then land on the anchor at its true
   * position. Twice, because images keep arriving — the second pass is
   * cheap and catches a slow one.
   */
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    let done = false;
    const land = () => {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(id);
      ScrollTrigger.refresh();
      if (!el) return;
      // The same offset every other anchor landing uses, so this one and the
      // page transition's agree on the spot instead of one moving the
      // section up under the navbar a second after the other placed it.
      scrollToTarget(el.getBoundingClientRect().top + window.scrollY, {
        offset: -headerOffset(),
        immediate: true,
      });
      done = true;
    };

    const first = window.setTimeout(land, 350);
    const second = window.setTimeout(land, 1400);
    const onLoad = () => {
      if (!done) land();
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.removeEventListener("load", onLoad);
    };
  }, [pathname]);

  useEffect(() => {
    if (window.location.hash) return;

    const toTop = () => {
      if (!window.location.hash) jumpToTop();
    };

    toTop();
    const frame = requestAnimationFrame(toTop);
    const late = window.setTimeout(toTop, 150);

    /* A page restored from the back/forward cache does not re-run the effect
       above; it fires pageshow with persisted set instead. */
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) toTop();
    };
    window.addEventListener("pageshow", onPageShow);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    lenisInstance = lenis;
    // A hold taken before Lenis existed — the entrance screen locks from the
    // first frame — still has to stop it.
    if (scrollLocks.size) lenis.stop();

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* Turning an iPad changes every section's height and therefore every
       scroll trigger's start and end. ScrollTrigger re-measures on resize by
       itself, but iOS fires orientationchange before the new viewport has
       settled, so the measurement it takes can be of the old one. Measuring
       again once it has settled — and telling Lenis its own size has changed
       — is what keeps the reveals and the shortcut bar on the right sections
       after a turn. */
    let settle = 0;
    const remeasure = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 250);
    };
    window.addEventListener('orientationchange', remeasure);
    window.matchMedia('(orientation: portrait)').addEventListener('change', remeasure);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('orientationchange', remeasure);
      window.matchMedia('(orientation: portrait)').removeEventListener('change', remeasure);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}
