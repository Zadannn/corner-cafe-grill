import type { Metadata } from "next";
import { HoursTable } from "@/components/HoursTable";
import { OpenStatus } from "@/components/OpenStatus";
import { PageHeader } from "@/components/PageHeader";
import {
  ADDRESS,
  ADDRESS_LINES,
  AMENITIES,
  EMAIL,
  HOURS_NOTE,
  IMAGES,
  MAPS_DIRECTIONS,
  MAPS_EMBED,
  PHONE_DISPLAY,
  PHONE_TEL,
  RESTAURANT_NAME,
} from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Visit & Contact",
  description:
    "Corner Cafe & Grill, 1695 Amwell Road, Somerset, NJ 08873. Open Mon–Fri 6:30 AM–4 PM, Sat 7 AM–3 PM. Call (732) 873-3799. Free parking.",
  alternates: { canonical: "/visit/" },
};

export default function VisitPage() {
  return (
    <>
      <PageHeader eyebrow="Visit & contact" title="Come see us on Amwell Road." lede={`${ADDRESS.area}. Free parking out front.`}>
        <OpenStatus />
      </PageHeader>
      <section className="section section-tight">
        <div className="wrap visit-grid">
          <div>
            <h2 className="h3">Address</h2>
            <p>
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </p>
            <h2 className="h3">Phone</h2>
            <p>
              <a className="text-link" href={PHONE_TEL}>
                {PHONE_DISPLAY}
              </a>
            </p>
            {EMAIL ? (
              <>
                <h2 className="h3">Email</h2>
                <p>
                  <a className="text-link" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                </p>
              </>
            ) : null}
            <h2 className="h3">Hours</h2>
            <HoursTable />
            <p className="fine-print">{HOURS_NOTE}</p>
            <figure className="framed-photo visit-photo">
              <img
                src={IMAGES.storefront.src}
                alt={IMAGES.storefront.alt}
                width={IMAGES.storefront.width}
                height={IMAGES.storefront.height}
                loading="lazy"
              />
              <figcaption>Look for the green DELI sign.</figcaption>
            </figure>
            <h2 className="h3">Good to know</h2>
            <ul className="amenity-list">
              {AMENITIES.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <p className="visit-actions">
              <a className="btn btn-accent" href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
              <a className="btn btn-line" href={PHONE_TEL}>
                Call us
              </a>
            </p>
          </div>
          <iframe
            className="map-frame is-tall"
            title={`Map of ${RESTAURANT_NAME}`}
            src={MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
