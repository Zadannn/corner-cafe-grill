import Link from "next/link";
import { OpenStatus } from "@/components/OpenStatus";
import { OrderButton } from "@/components/OrderButton";
import { RatingStrip } from "@/components/RatingStrip";
import { Reveal } from "@/components/Reveal";
import { HoursTable } from "@/components/HoursTable";
import { formatPrice, menu } from "@/data/menu";
import {
  ADDRESS_LINES,
  IMAGES,
  MAPS_DIRECTIONS,
  MAPS_EMBED,
  PHONE_DISPLAY,
  PHONE_TEL,
  RESTAURANT_NAME,
  TESTIMONIAL,
} from "@/data/site";

const highlights = [
  { id: "breakfast-sandwiches", kicker: "Mornings from 6:30", pick: "Meat, Egg & Cheese" },
  { id: "local-somerset", kicker: "Named for our roads", pick: "Franklin" },
  { id: "heart-attack-grill", kicker: "Bring an appetite", pick: "Cardiac Arrest Burger" },
  { id: "subs", kicker: "Best Subs in Jersey", pick: "Italian Sub" },
];

export default function HomePage() {
  const cards = highlights.map((h) => {
    const category = menu.find((c) => c.id === h.id)!;
    const item = category.items.find((i) => i.name === h.pick) ?? category.items[0];
    return { ...h, category, item };
  });

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <OpenStatus className="hero-status" />
            <h1 className="stagger" style={{ ["--i" as string]: 1 }}>
              Somerset&apos;s corner for <em>pork roll</em>, piled-high subs &amp; breakfast made with love.
            </h1>
            <p className="lede stagger" style={{ ["--i" as string]: 2 }}>
              A family-owned breakfast &amp; lunch deli on Amwell Road. Our sandwiches are named after the Franklin
              Township streets we call home.
            </p>
            <div className="hero-actions stagger" style={{ ["--i" as string]: 3 }}>
              <OrderButton className="btn btn-accent btn-lg">Order Pickup</OrderButton>
              <a className="btn btn-line btn-lg" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <p className="hero-sub stagger" style={{ ["--i" as string]: 4 }}>
              <Link className="text-link" href="/menu/">
                Browse the full menu
              </Link>{" "}
              · 128 items, no zooming required
            </p>
          </div>
          <figure className="hero-photo stagger" style={{ ["--i" as string]: 2 }}>
            <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} width={800} height={600} fetchPriority="high" />
            <figcaption className="hero-badge">
              <strong>#12</strong>
              <span>Best Pork Roll Sandwich in NJ</span>
            </figcaption>
          </figure>
        </div>
        <div className="wrap">
          <RatingStrip />
        </div>
      </section>

      <Reveal>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">From the griddle</p>
                <h2>Four reasons regulars keep coming back.</h2>
              </div>
              <Link className="btn btn-line" href="/menu/">
                Full menu
              </Link>
            </div>
            <div className="highlight-grid">
              {cards.map((c) => (
                <Link key={c.id} href={`/menu/#${c.id}`} className="highlight-card">
                  <p className="eyebrow">{c.kicker}</p>
                  <h3>{c.category.name}</h3>
                  <p className="highlight-pick">
                    Try the <strong>{c.item.name}</strong>
                    {formatPrice(c.item) ? <> · {formatPrice(c.item)}</> : null}
                  </p>
                  {c.item.description ? <p>{c.item.description}</p> : null}
                  <span className="highlight-cta" aria-hidden="true">
                    See {c.category.items.length} items →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section section-dark">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Local Somerset Series</p>
              <h2>A sandwich for every corner of Franklin Township.</h2>
              <p>
                The Amwell. The Middlebush. The Spooky Brook. Our specialty sandwiches take their names from the roads,
                schools and neighborhoods around us. Find your street.
              </p>
              <ul className="street-list">
                {menu
                  .find((c) => c.id === "local-somerset")!
                  .items.map((i) => (
                    <li key={i.name}>
                      <strong>{i.name}</strong>
                      <span>{i.description}</span>
                    </li>
                  ))}
              </ul>
            </div>
            <figure className="framed-photo">
              <img src={IMAGES.cover.src} alt={IMAGES.cover.alt} width={1200} height={672} loading="lazy" />
            </figure>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="wrap quote-block">
            <blockquote>
              <p>“{TESTIMONIAL.quote}”</p>
              <footer>— {TESTIMONIAL.source}</footer>
            </blockquote>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section section-amber">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Catering</p>
              <h2>Feeding the office? Get a price in 30 seconds.</h2>
              <p>
                Breakfast platters, sandwich trays, party subs and hot lunch for 10 to 150 people. Use our estimator,
                then give us a call to lock it in. Rated 5.0★ on ezCater.
              </p>
              <Link className="btn btn-dark" href="/catering/">
                Build a catering quote
              </Link>
            </div>
            <figure className="framed-photo">
              <img src={IMAGES.catering.src} alt={IMAGES.catering.alt} width={976} height={549} loading="lazy" />
            </figure>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section">
          <div className="wrap visit-grid">
            <div>
              <p className="eyebrow">Visit {RESTAURANT_NAME}</p>
              <h2>Right on Amwell Road.</h2>
              <p>
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
              </p>
              <p>Free parking lot, street parking and a wheelchair-accessible entrance.</p>
              <HoursTable />
              <p className="visit-actions">
                <a className="btn btn-accent" href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
                <a className="btn btn-line" href={PHONE_TEL}>
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
            <iframe
              className="map-frame"
              title={`Map of ${RESTAURANT_NAME}, ${ADDRESS_LINES.join(", ")}`}
              src={MAPS_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </Reveal>
    </>
  );
}
