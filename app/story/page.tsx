import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { StreetSign } from "@/components/StreetSign";
import { streetSeries } from "@/data/home";
import { menu } from "@/data/menu";
import { ACCOLADE, COMMUNITY, IMAGES, RESTAURANT_NAME } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Corner Cafe & Grill is a family-owned breakfast and lunch deli in Somerset, NJ, with sandwiches named after Franklin Township roads and neighborhoods.",
  alternates: { canonical: "/story/" },
};

export default function StoryPage() {
  const seriesId = streetSeries?.categoryId;
  const streets = menu.find((c) => c.id === seriesId)?.items ?? [];
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="A neighborhood deli, made with love."
        lede={`${RESTAURANT_NAME} is family-owned and operated, a warm corner of Franklin Township where breakfast starts at 6:30 and the regulars know each other by name.`}
      />
      <section className="section section-tight">
        <div className="wrap split">
          <div className="prose">
            <h2>Named after home</h2>
            <p>
              Walk through our specialty sandwiches and you&apos;ll take a tour of the neighborhood. Each one is named
              for a road, school or neighborhood in Franklin Township and Somerset County.
            </p>
            <p className="street-tags">
              {streets.map((s) => (
                <StreetSign key={s.name} name={s.name} small />
              ))}
            </p>
            <h2>Recognized for our pork roll</h2>
            <p>
              Our Taylor pork roll, egg &amp; cheese was ranked{" "}
              <a className="text-link" href={ACCOLADE.url} target="_blank" rel="noopener noreferrer">
                {ACCOLADE.title}
              </a>{" "}
              ({ACCOLADE.source}).
            </p>
          </div>
          <figure className="framed-photo">
            <img src={IMAGES.storefront.src} alt={IMAGES.storefront.alt} loading="lazy" />
          </figure>
        </div>
      </section>
      <Reveal>
        <section className="section section-dark">
          <div className="wrap">
            <p className="eyebrow">In the community</p>
            <h2>Part of the neighborhood.</h2>
            <div className="community-grid">
              {COMMUNITY.map((c) => (
                <a key={c.title} className="community-card" href={c.url} target="_blank" rel="noopener noreferrer">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
