"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, ArrowUpRight, Menu } from "lucide-react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { VersionSwitcher } from "@/components/VersionSwitcher";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// The contact form is only fetched when the button is hovered, focused or clicked.
const loadContactDialog = () => import("@/components/ContactDialog");
const ContactDialog = dynamic(loadContactDialog, { ssr: false });

const CONTACT_FORM_HREF = "/contact#contact-form";

const navLinks = [
  { label: "Work", href: "/works" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const focusRing =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-(--text-primary) dark:focus-visible:outline-(--accent-primary)";

/**
 * Nav: a quiet bar at the top of the page, as wide as the page container, that condenses
 * into a centred glass capsule exactly as wide as the content once the page scrolls. The
 * header keeps a fixed height, so the change never shifts the layout, and a sentinel
 * observer (not a scroll listener) drives it.
 */
export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactLoaded, setContactLoaded] = useState(false);

  // The Contact page already shows the form, so there the button is a plain link to it.
  const onContactPage = pathname === "/contact";

  // Without JavaScript, or with a modified click, this stays a link to the Contact page.
  const openContact = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onContactPage) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setContactLoaded(true);
    setContactOpen(true);
  };

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setCondensed(!entry.isIntersecting);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const current =
      root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    root.classList.toggle("dark", next === "dark");
    root.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
  };

  // Determine active link: exact match for home, prefix match for sections
  // (so "/works" is active on "/works" and "/works/[slug]"). The trailing
  // slash in startsWith prevents "/works" matching e.g. "/works-archive".
  const isActive = (href: string | null): boolean => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const themeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={cn(
        "theme-toggle flex size-9 shrink-0 items-center justify-center rounded-full border border-(--border-faint) text-(--text-muted) transition-colors duration-(--motion-fast) hover:text-(--text-primary)",
        focusRing,
      )}
    >
      <Sun className="theme-toggle__sun" size={16} aria-hidden="true" />
      <Moon className="theme-toggle__moon" size={16} aria-hidden="true" />
    </button>
  );

  return (
    <>
      {/* Sentinel: while this 24px (h-6) band is on screen the nav stays a full-width bar. */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-6 w-px"
      />

      <header
        data-condensed={condensed ? "" : undefined}
        className="group/nav sticky top-0 z-50 h-18 px-0 md:h-20"
      >
        <div
          className={cn(
            "mx-auto flex h-18 w-full max-w-(--container-max) items-center justify-between border border-transparent bg-(--bg-page) px-6 md:h-20 md:px-10",
            "transition-[max-width,height,margin,padding,border-radius,background-color,border-color,box-shadow] duration-500 ease-(--ease-out) motion-reduce:transition-none",
            "group-data-condensed/nav:mt-2 group-data-condensed/nav:h-14 group-data-condensed/nav:max-w-[calc(min(var(--container-max),100%)-3rem)] group-data-condensed/nav:rounded-full group-data-condensed/nav:border-(--border-faint) group-data-condensed/nav:bg-(--bg-nav)/75 group-data-condensed/nav:pr-2 group-data-condensed/nav:pl-5 group-data-condensed/nav:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.5)] group-data-condensed/nav:backdrop-blur-xl group-data-condensed/nav:backdrop-saturate-150",
            "md:group-data-condensed/nav:mt-3 md:group-data-condensed/nav:max-w-[calc(min(var(--container-max),100%)-5rem)] md:group-data-condensed/nav:pl-6",
          )}
        >
          {/* Left: wordmark */}
          <div className="flex flex-1 items-center">
            <Logo asLink className="whitespace-nowrap" iconClassName="h-8 w-8" />
          </div>

          {/* Center: nav links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex h-10 items-center rounded-full px-3.5 font-heading text-[15px] font-medium tracking-[-0.01em] transition-colors duration-(--motion-fast) lg:px-4",
                    "hover:bg-(--bg-surface)/60 hover:text-(--text-primary)",
                    active ? "text-(--text-primary)" : "text-(--text-muted)",
                    focusRing,
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-primary"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: version, theme toggle, CTA */}
          <div className="flex flex-1 items-center justify-end gap-2 md:gap-2.5">
            <VersionSwitcher />

            {themeToggle}

            <Button
              render={
                <Link
                  href={CONTACT_FORM_HREF}
                  onClick={openContact}
                  onPointerEnter={loadContactDialog}
                  onFocus={loadContactDialog}
                  aria-haspopup={onContactPage ? undefined : "dialog"}
                />
              }
              nativeButton={false}
              variant="arrow"
              className="hidden h-10 gap-2.5 pr-1 pl-4 text-sm lg:inline-flex [&_[data-slot=button-arrow]]:size-8"
            >
              Get in touch
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "flex rounded-full border border-(--border-faint) text-(--text-primary) focus-visible:border-(--border-faint) focus-visible:ring-0 md:hidden",
                      focusRing,
                    )}
                    aria-label="Open navigation menu"
                  />
                }
              >
                <Menu size={18} aria-hidden="true" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-[min(88vw,360px)] border-l border-(--border-faint) bg-(--bg-nav) px-6 pt-5 pb-6"
              >
                <SheetHeader className="px-0 pt-0 pb-6">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Main navigation links and display controls.
                  </SheetDescription>
                  <Logo />
                </SheetHeader>

                <nav className="flex flex-col gap-2" aria-label="Mobile primary">
                  {navLinks.map((link) => {
                    const active = isActive(link.href);

                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-2xl border px-4 font-heading text-lg font-medium tracking-[-0.02em] transition-colors duration-(--motion-fast) hover:bg-(--bg-surface)/60",
                          active
                            ? "border-(--border-default) text-(--text-primary)"
                            : "border-(--border-faint) text-(--text-secondary)",
                          focusRing,
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          {link.label}
                          {active && (
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-primary"
                            />
                          )}
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-6 flex items-center justify-between rounded-2xl border border-(--border-faint) px-4 py-3 text-(--text-primary)">
                  <span className="font-heading text-sm font-medium">Theme</span>
                  {themeToggle}
                </div>

                <Button
                  render={
                    // Small screens go to the Contact page: a long form is awkward in a modal there.
                    <Link href={CONTACT_FORM_HREF} onClick={() => setMobileOpen(false)} />
                  }
                  nativeButton={false}
                  variant="arrow"
                  className="mt-4 w-full justify-between"
                >
                  Get in touch
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {contactLoaded && !onContactPage && (
        <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      )}
    </>
  );
}
