import type { Metadata } from "next";
import { SafeImage } from "@/components/SafeImage";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { StreetSign } from "@/components/StreetSign";
import { story, streetSeries, pages } from "@/config/content";
import { menu } from "@/data/menuData";
import { ACCOLADE, COMMUNITY, IMAGES } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: pages.story.metaTitle,
  description: pages.story.metaDescription,
  alternates: { canonical: "/story/" },
};

export default function StoryPage() {
  const seriesId = streetSeries?.categoryId;
  const streets = menu.find((c) => c.id === seriesId)?.items ?? [];
  return (
    <>
      <PageHeader
        eyebrow={pages.story.eyebrow}
        title={pages.story.title}
        lede={pages.story.lede}
      />
      <section className="section section-tight">
        <div className="wrap split">
          <div className="prose">
            <h2>{story.seriesHeading}</h2>
            <p>{story.seriesText}</p>
            <p className="street-tags">
              {streets.map((s) => (
                <StreetSign key={s.name} name={s.name} small />
              ))}
            </p>
            {story.accoladeHeading ? (
              <>
                <h2>{story.accoladeHeading}</h2>
                <p>
                  {story.accoladeIntro}{" "}
                  <a className="text-link" href={ACCOLADE.url} target="_blank" rel="noopener noreferrer">
                    {ACCOLADE.title}
                  </a>{" "}
                  ({ACCOLADE.source}).
                </p>
              </>
            ) : null}
          </div>
          <div className="photo-stack">
            <figure className="framed-photo">
              <SafeImage image={IMAGES.interior} />
              <figcaption>{story.interiorCaption}</figcaption>
            </figure>
            <figure className="framed-photo is-board">
              <SafeImage image={IMAGES.menuBoard} />
              <figcaption>{story.boardCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <Reveal>
        <section className="section section-dark">
          <div className="wrap">
            <p className="eyebrow">{story.communityEyebrow}</p>
            <h2>{story.communityTitle}</h2>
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
