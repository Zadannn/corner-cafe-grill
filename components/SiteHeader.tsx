"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { OpenStatus } from "@/components/OpenStatus";
import { OrderButton } from "@/components/OrderButton";
import { nav, PHONE_DISPLAY, PHONE_TEL, RESTAURANT_NAME, TAGLINE, WORDMARK } from "@/data/site";

function current(pathname: string, href: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const target = href.length > 1 ? href.replace(/\/$/, "") : href;
  return path === target;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="topline">
        <div className="wrap topline-row">
          <OpenStatus />
          <a href={PHONE_TEL} className="topline-phone">
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="wrap header-bar">
        <Link href="/" className="wordmark" aria-label={`${RESTAURANT_NAME} home`}>
          <strong>{WORDMARK.main}</strong>
          {WORDMARK.script ? <em>{WORDMARK.script}</em> : null}
          <span>{TAGLINE}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
        </nav>
        <OrderButton className="btn btn-accent header-order">Order Pickup</OrderButton>
        <button
          type="button"
          className={open ? "menu-toggle is-open" : "menu-toggle"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-toggle-bars" aria-hidden="true" />
        </button>
      </div>
      <nav id="mobile-nav" className={open ? "nav-panel is-open" : "nav-panel"} aria-label="Mobile" inert={!open}>
        <div className="wrap">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(pathname, item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
