"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { env, scrollToEl, scrollTop } from "@/lib/motion/env";
import { bootGlobal, curtainIn, curtainOut, setMenu, transitionTarget } from "@/lib/motion/global";
import { bootPage } from "@/lib/motion/page";

/**
 * Drives the site's motion. Renders nothing.
 * - once per visit: smooth scroll, nav, menu, cursor and the first-load preloader
 * - per route: text splits, scroll reveals, pinned sections, forms and toggles
 * - between routes: the curtain covers the old page, the router swaps it, the curtain lifts
 */
const samePath = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

export function MotionProvider() {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef(false);
  const teardown = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const url = transitionTarget(e);
      if (!url) return;
      if (samePath(url.pathname, location.pathname)) {
        setMenu(false);
        const t = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (t) {
          e.preventDefault();
          e.stopPropagation();
          history.replaceState(history.state, "", url.hash);
          scrollToEl(t);
        }
        return;
      }
      if (env.R) {
        setMenu(false);
        return; // let next/link navigate without the curtain
      }
      e.preventDefault();
      e.stopPropagation();
      pending.current = true;
      curtainIn(() => {
        teardown.current?.();
        router.push(url.pathname + url.search + url.hash, { scroll: false });
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  useLayoutEffect(() => {
    bootGlobal();
    if (document.documentElement.classList.contains("menu-open")) setMenu(false);
    const hashTarget = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (pending.current) {
      pending.current = false;
      scrollTop();
      env.introDone = curtainOut();
    }
    teardown.current = bootPage();
    if (hashTarget) env.introDone.then(() => scrollToEl(hashTarget));
    return () => {
      teardown.current?.();
      teardown.current = null;
    };
  }, [pathname]);

  return null;
}
