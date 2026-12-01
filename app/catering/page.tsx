import type { Metadata } from "next";
import { CateringEstimator } from "@/components/CateringEstimator";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { SLOTS } from "@/data/photos";
import { ORDER, PHONE_DISPLAY, PHONE_TEL } from "@/data/site";

export const metadata: Metadata = {
  title: "Corporate Catering",
  description:
    "Office breakfast and lunch catering in Somerset & Franklin Township, NJ. Sandwich trays, party subs, breakfast platters and hot lunch for 10–150 guests. Get an instant estimate.",
  alternates: { canonical: "/catering/" },
};

export default function CateringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catering"
        title="Office breakfasts & lunches, handled."
        lede="From a 10-person team meeting to a 150-person company lunch. Build your order below for an instant estimate, then call us to confirm."
      >
        <a className="btn btn-accent" href={PHONE_TEL}>
          Call {PHONE_DISPLAY}
        </a>
        <a className="btn btn-line" href={ORDER.catering.url} target="_blank" rel="noopener noreferrer">
          5.0★ on ezCater
        </a>
      </PageHeader>
      <section className="section section-tight">
        <div className="wrap">
          <CateringEstimator />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <figure className="framed-photo is-catering">
            <Photo name={SLOTS.cateringHero} sizes="(max-width: 1023px) 92vw, 560px" />
            <figcaption>Pinwheel wraps, cut and arranged for an office order.</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Good to know</p>
            <h2>How catering works</h2>
            <ol className="steps-list">
              <li>
                <strong>Build your estimate</strong> above. Pick a headcount and what you&apos;d like.
              </li>
              <li>
                <strong>Call {PHONE_DISPLAY}</strong> with your summary. We&apos;ll confirm the menu and final price.
              </li>
              <li>
                <strong>Pick up or get it delivered</strong>, fresh and ready for your team.
              </li>
            </ol>
            <p className="fine-print">Please give us at least a day&apos;s notice for catering orders.</p>
          </div>
        </div>
      </section>
    </>
  );
}
