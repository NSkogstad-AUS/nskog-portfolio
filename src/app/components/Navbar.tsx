"use client";

import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import navData from "@/data/navigation.json";
import React, { useEffect, useRef } from "react";

type NavLink = { label: string; href: string };

const buildCrumbs = (pathname: string) => {
  const parts = pathname
    .split("/")
    .filter(Boolean)
    .filter((part) => part.toLowerCase() !== "pages");

  const isHome = parts.length === 0 || (parts.length === 1 && parts[0].toLowerCase() === "home");
  return isHome ? ["~"] : ["~", ...parts];
};

export function Navbar() {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scrollProgress = () => {
      const scrollTop = Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop, 0);
      const progress = Math.min(1, scrollTop / 100);
      return progress * progress * (3 - 2 * progress);
    };
    let current = scrollProgress();
    let target = current;
    let frame: number | null = null;
    let previousTime = 0;
    const paint = () => nav.style.setProperty("--nav-progress", current.toFixed(4));

    const animate = (time: number) => {
      const elapsed = Math.min(64, time - previousTime);
      previousTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / 65));
      if (Math.abs(target - current) < 0.001) current = target;
      paint();
      frame = current === target ? null : window.requestAnimationFrame(animate);
    };

    const update = () => {
      target = scrollProgress();
      if (motion.matches) {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        current = target;
        paint();
      } else if (frame === null && current !== target) {
        previousTime = performance.now();
        frame = window.requestAnimationFrame(animate);
      }
    };

    paint();
    window.addEventListener("scroll", update, { passive: true, capture: true });
    window.addEventListener("pageshow", update);
    motion.addEventListener("change", update);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("pageshow", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  const disableViewTransitions = (duration = 800) => {
    if (typeof document === "undefined") return;
    const el = document.documentElement;
    el.classList.add("vt-disable");
    window.setTimeout(() => {
      el.classList.remove("vt-disable");
    }, duration);
  };

  const handleRootClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isHome = pathname === "/" || pathname === "" || pathname === "/home";
    if (isHome) {
      e.preventDefault();
      disableViewTransitions(1000);
      window.scrollTo({ top: 0, behavior: "auto" });
      document.body.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    disableViewTransitions();
  };

  return (
    <nav ref={navRef} className="navbar" aria-label="Main navigation">
      <div className="navbar__inner">
        <div className="navbar__location">
          {crumbs.map((part, idx) => {
            const isActive = idx === crumbs.length - 1;
            const isRoot = part === "~";
            return (
              <React.Fragment key={`${part}-${idx}`}>
                {isRoot ? (
                  <Link
                    href="/"
                    className={`navbar__crumb${isActive ? " is-active" : ""} navbar__crumb--root`}
                    aria-label="Back to home"
                    data-no-transitions
                    onClick={handleRootClick}
                  >
                    {part}
                  </Link>
                ) : (
                  <span className={`navbar__crumb${isActive ? " is-active" : ""}`}>{part}</span>
                )}
                {idx < crumbs.length - 1 && <span className="navbar__divider">/</span>}
              </React.Fragment>
            );
          })}
          <span className="blink" />
        </div>

        <ul className="navbar__links">
          {(navData.links as NavLink[]).map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)) ? "page" : undefined}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
