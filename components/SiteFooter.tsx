import Link from "next/link";
import { HoursTable } from "@/components/HoursTable";
import { Logo } from "@/components/Logo";
import { OrderButton } from "@/components/OrderButton";
import {
  ADDRESS_LINES,
  AGENCY_NAME,
  CONCEPT_DISCLAIMER,
  CONCEPT_MODE,
  FOOTER_BLURB,
  MAPS_DIRECTIONS,
  nav,
  PHONE_DISPLAY,
  PHONE_TEL,
  RESTAURANT_NAME,
  SOCIAL,
} from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <span className="footer-logo">
            <Logo />
          </span>
          <p className="footer-name">{RESTAURANT_NAME}</p>
          <p>{FOOTER_BLURB}</p>
          <p>
            <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer">
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </a>
          </p>
          <p>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Hours</p>
          <HoursTable />
        </div>
        <nav aria-label="Footer">
          <p className="footer-label">Explore</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-actions">
          <p className="footer-label">Follow along</p>
          <ul className="social-list">
            {SOCIAL.map((s) =>
              s.url ? (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <span>{s.handle}</span>
                  </a>
                </li>
              ) : (
                <li key={s.label} className="is-muted">
                  {s.label} <span>{s.handle}</span>
                </li>
              ),
            )}
          </ul>
          <OrderButton className="btn btn-accent">Order Pickup</OrderButton>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>
          {CONCEPT_MODE ? (
            <>© {year} {AGENCY_NAME}.</>
          ) : (
            <>
              © {year} {RESTAURANT_NAME}. All rights reserved.
            </>
          )}
        </p>
        {CONCEPT_MODE ? <p>{CONCEPT_DISCLAIMER}</p> : null}
      </div>
    </footer>
  );
}
