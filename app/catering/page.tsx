import type { Metadata } from "next";
import { SafeImage } from "@/components/SafeImage";
import { pages } from "@/config/content";
import { CateringEstimator } from "@/components/CateringEstimator";
import { PageHeader } from "@/components/PageHeader";
import { IMAGES, ORDER, PHONE_DISPLAY, PHONE_TEL } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: pages.catering.metaTitle,
  description: pages.catering.metaDescription,
  alternates: { canonical: "/catering/" },
};

export default function CateringPage() {
  return (
    <>
      <PageHeader
        eyebrow={pages.catering.eyebrow}
        title={pages.catering.title}
        lede={pages.catering.lede}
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
          <figure className="framed-photo">
            <SafeImage image={IMAGES.catering} />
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
