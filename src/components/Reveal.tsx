"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
};

/**
 * Scroll-triggered fade-up. Content is visible by default (server render, no JS,
 * reduced motion); the hidden start state is applied only to elements that begin
 * below the fold.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = element.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) element.classList.add("reveal-pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          if (target.classList.contains("reveal-pending")) {
            target.style.animationDelay = `${delay}s`;
            target.classList.remove("reveal-pending");
            target.classList.add("reveal-in");
          }
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  const Component = as as "div";

  return (
    <Component ref={ref as React.Ref<HTMLDivElement>} className={className}>
      {children}
    </Component>
  );
}
