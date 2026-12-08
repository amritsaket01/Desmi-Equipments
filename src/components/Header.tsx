"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ADDRESS_LINES, COMPANY, PRODUCT_CATEGORIES } from "@/content/company";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/projects", label: "Products & Projects", menu: true },
  { href: "/quality", label: "Quality" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Glass header: transparent frosted glass over the hero (rgba 0.12, blur 18px,
 * saturate 160%), turning solid pearl with navy text after 80px of scroll.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileDialogRef = useRef<HTMLDivElement | null>(null);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);

  // Close the mobile drawer on navigation without an extra effect.
  if (open && openPath !== pathname) {
    setOpen(false);
    setOpenPath(pathname);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = mobilePanelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!mobileDialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobilePanelRef.current
      ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
      ?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      window.requestAnimationFrame(() => menuButton?.focus());
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          solid
            ? "border-silver/80 bg-pearl/95 shadow-[0_10px_30px_-20px_rgba(14,34,56,0.5)] backdrop-blur-[18px] backdrop-saturate-[1.6]"
            : "border-silver/30 bg-[rgba(248,250,252,0.12)] backdrop-blur-[18px] backdrop-saturate-[1.6]"
        }`}
      >
        <div
          className={`container-page flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? "h-16 lg:h-[4.25rem]" : "h-[4.5rem] lg:h-[5.25rem]"
          }`}
        >
          <Link
            href="/"
            aria-label="Desmi Equipments — home"
            className="flex shrink-0 items-center"
          >
            <Logo tone={solid ? "dark" : "light"} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {PRIMARY_LINKS.map((link) => {
                const active = isActive(link.href);
                const base = `nav-underline inline-flex items-center gap-1 rounded-md px-2.5 py-2 font-display text-[0.9rem] font-semibold transition-colors duration-300 xl:px-3.5 xl:text-[0.95rem] ${
                  solid
                    ? "text-navy hover:text-sky-deep"
                    : "text-white hover:text-glacier"
                } ${active ? (solid ? "text-sky-deep" : "text-glacier") : ""}`;

                if (!("menu" in link)) {
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={base}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={link.href}
                    className="group relative"
                    onMouseLeave={() => setProductsOpen(false)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setProductsOpen(false);
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      aria-haspopup="true"
                      aria-expanded={productsOpen}
                      onFocus={() => setProductsOpen(true)}
                      onMouseEnter={() => setProductsOpen(true)}
                      className={base}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          productsOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                    {productsOpen ? (
                      <div className="anim-menu-in absolute top-full left-1/2 z-10 w-[24rem] -translate-x-1/2 pt-3">
                        <div className="overflow-hidden rounded-lg border border-silver/80 bg-pearl text-navy shadow-[0_28px_60px_-24px_rgba(14,34,56,0.55)]">
                          <p className="border-b border-silver/60 bg-mist px-5 py-3 font-display text-[0.72rem] font-bold tracking-[0.14em] text-steel uppercase">
                            Product categories
                          </p>
                          <ul className="p-2">
                            {PRODUCT_CATEGORIES.map((category) => (
                              <li key={category.slug}>
                                <Link
                                  href={`/projects#${category.slug}`}
                                  onClick={() => setProductsOpen(false)}
                                  onBlur={(event) => {
                                    if (
                                      !event.currentTarget
                                        .closest("li.group")
                                        ?.contains(event.relatedTarget as Node | null)
                                    )
                                      setProductsOpen(false);
                                  }}
                                  className="block rounded-md px-3 py-2.5 transition-colors hover:bg-mist focus-visible:bg-mist"
                                >
                                  <span className="block font-display text-[0.95rem] font-bold text-navy">
                                    {category.label}
                                  </span>
                                  <span className="mt-0.5 block text-[0.82rem] leading-snug text-ink">
                                    {category.summary}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href="/projects"
                            onClick={() => setProductsOpen(false)}
                            className="flex items-center justify-between border-t border-silver/60 px-5 py-3 font-display text-[0.85rem] font-bold text-sky-deep transition-colors hover:bg-mist"
                          >
                            View all products & projects
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-primary hidden min-h-[2.75rem] px-5 py-2.5 sm:inline-flex"
            >
              Get a Quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-md border transition-colors duration-300 lg:hidden ${
                solid
                  ? "border-silver bg-white text-navy hover:border-sky"
                  : "border-white/40 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {open ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="scroll-progress absolute inset-x-0 bottom-[-1px] h-[2px] scale-x-0 bg-sky"
        />
      </header>

      {/* Mobile drawer */}
      {open ? (
        <div
          ref={mobileDialogRef}
          id="mobile-navigation"
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="anim-fade-in absolute inset-0 h-full w-full cursor-default bg-navy/60 backdrop-blur-[2px]"
          />
          <div
            ref={mobilePanelRef}
            className="anim-drawer-in absolute inset-y-0 right-0 flex w-[min(90vw,24rem)] flex-col overflow-y-auto bg-pearl shadow-2xl"
          >
            <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-silver/70 px-5">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-silver bg-white text-navy"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-4 py-4">
              <ul>
                {PRIMARY_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href} className="border-b border-silver/50 last:border-b-0">
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[3.5rem] items-center justify-between px-2 font-display text-[1.2rem] font-semibold ${
                          active ? "text-sky-deep" : "text-navy"
                        }`}
                      >
                        {link.label}
                        {active ? (
                          <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />
                        ) : null}
                      </Link>
                      {"menu" in link ? (
                        <ul className="mb-3 ml-2 grid gap-1 border-l-2 border-champagne/70 pl-4">
                          {PRODUCT_CATEGORIES.map((category) => (
                            <li key={category.slug}>
                              <Link
                                href={`/projects#${category.slug}`}
                                className="flex min-h-[2.75rem] items-center text-[1rem] text-ink hover:text-sky-deep"
                              >
                                {category.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="shrink-0 space-y-3 border-t border-silver/70 bg-mist px-5 py-5">
              <Link href="/contact" className="btn-primary w-full">
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={`tel:${COMPANY.phoneHref}`} className="btn-outline w-full justify-start gap-3 px-4">
                <Phone className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                {COMPANY.phone}
              </a>
              <address className="pt-1 text-[0.82rem] leading-relaxed text-ink not-italic">
                {ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
