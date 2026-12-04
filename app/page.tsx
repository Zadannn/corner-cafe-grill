import Link from "next/link";
import { HeartLine } from "@/components/HeartLine";
import { HoursTable } from "@/components/HoursTable";
import { Marquee } from "@/components/Marquee";
import { OpenStatus } from "@/components/OpenStatus";
import { Photo } from "@/components/Photo";
import { OrderButton } from "@/components/OrderButton";
import { RatingStrip } from "@/components/RatingStrip";
import { Reveal } from "@/components/Reveal";
import { Stamp } from "@/components/Stamp";
import { StreetSign } from "@/components/StreetSign";
import { cateringAddOns, cateringPackages } from "@/data/catering";
import { cateringTeaser, counter, hero, stamp, streetSeries, ticker, visit, warningSeries } from "@/data/home";
import { formatPrice, menu, menuItemCount } from "@/data/menu";
import { counterPhotos, photo, SLOTS } from "@/data/photos";
import {
  ADDRESS_LINES,
  MAPS_DIRECTIONS,
  MAPS_EMBED,
  PHONE_DISPLAY,
  PHONE_TEL,
  RESTAURANT_NAME,
  TESTIMONIAL,
} from "@/data/site";

function cat(id: string) {
  const found = menu.find((c) => c.id === id);
  if (!found) throw new Error(`data/home.ts references unknown menu category "${id}"`);
  return found;
}

function item(categoryId: string, name: string) {
  const found = cat(categoryId).items.find((i) => i.name === name);
  if (!found) throw new Error(`data/home.ts references unknown item "${name}" in "${categoryId}"`);
  return found;
}

/** Draws every "&" in the accent colour. */
function withAmp(text: string) {
  return text.split("&").flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span key={i} className="amp">
            &amp;
          </span>,
          part,
        ],
  );
}

/** Sample ticket on the home page, computed from the real estimator data. */
function sampleTicket(guests = 25) {
  const r5 = (n: number) => Math.round(n / 5) * 5;
  const range = ([lo, hi]: [number, number]) => [r5(lo * guests), r5(hi * guests)] as const;
  const pkg = cateringPackages.find((p) => p.id === cateringTeaser.samplePackageId) ?? cateringPackages[0];
  const rows = [
    { label: `${guests} × ${pkg.name}`, r: range(pkg.perPerson) },
    ...cateringAddOns
      .filter((a) => cateringTeaser.sampleAddOnIds.includes(a.id))
      .map((a) => ({ label: `+ ${a.short}`, r: range(a.perPerson) })),
  ];
  const total: [number, number] = [0, 0];
  for (const row of rows) {
    total[0] += row.r[0];
    total[1] += row.r[1];
  }
  return { rows, total };
}

export default function HomePage() {
  const ticket = sampleTicket();
  const street = streetSeries ? cat(streetSeries.categoryId) : null;
  const warning = warningSeries ? cat(warningSeries.categoryId) : null;
  const featured = warningSeries ? item(warningSeries.categoryId, warningSeries.featuredItem) : null;
  const [ledeBefore, ledeAfter = ""] = warningSeries ? warningSeries.lede.split("{featured}") : ["", ""];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero paper">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hand-note stagger" style={{ ["--i" as string]: 0 }}>
              {hero.note}
            </p>
            <h1 className="hero-title stagger" style={{ ["--i" as string]: 1 }}>
              {withAmp(hero.title)}
              {hero.kicker ? <span className="hero-title-sub">{hero.kicker}</span> : null}
            </h1>
            <p className="lede stagger" style={{ ["--i" as string]: 2 }}>
              {hero.lede}
            </p>
            <div className="hero-actions stagger" style={{ ["--i" as string]: 3 }}>
              <OrderButton className="btn btn-accent btn-lg">Order Pickup</OrderButton>
              <a className="btn btn-line btn-lg" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <p className="hero-sub stagger" style={{ ["--i" as string]: 4 }}>
              <OpenStatus />
              <Link className="text-link" href="/menu/">
                See all {menuItemCount} items
              </Link>
            </p>
          </div>
          <figure className="hero-photo stagger" style={{ ["--i" as string]: 2 }}>
            <span className="tape tape-left" aria-hidden="true" />
            <span className="tape tape-right" aria-hidden="true" />
            <Photo name={SLOTS.hero} sizes="(max-width: 1023px) 92vw, 520px" priority />
            {stamp ? <Stamp className="hero-stamp" center={stamp.center} ring={stamp.ring} /> : null}
          </figure>
        </div>
      </section>

      <Marquee items={ticker} />

      <section className="section section-tight">
        <div className="wrap">
          <RatingStrip />
        </div>
      </section>

      {/* ---------- At the counter ---------- */}
      <Reveal>
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">{counter.eyebrow}</p>
                <h2>{counter.title}</h2>
              </div>
              <Link className="btn btn-line" href="/menu/">
                Full menu
              </Link>
            </div>
            <div className="counter-grid">
              {counter.picks.map((c) => {
                const category = cat(c.categoryId);
                const dish = item(c.categoryId, c.item);
                return (
                  <Link key={c.categoryId} href={`/menu/#${c.categoryId}`} className="board-card">
                    {counterPhotos[c.categoryId] ? (
                      <span className="board-card-photo">
                        <Photo name={counterPhotos[c.categoryId]!} sizes="(max-width: 767px) 92vw, 400px" />
                      </span>
                    ) : null}
                    <span className="board-card-cat">{category.name}</span>
                    <span className="board-card-line">
                      <strong>{dish.name}</strong>
                      <span className="leader" aria-hidden="true" />
                      <span className="board-card-price">{formatPrice(dish) ?? ""}</span>
                    </span>
                    <span className="board-card-note">{c.note}</span>
                    <span className="board-card-cta">
                      {category.items.length} on the board <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- Street-sign series ---------- */}
      {streetSeries && street ? (
        <Reveal>
          <section className="section section-street">
            <div className="wrap">
              <div className="section-head">
                <div>
                  <p className="eyebrow">{streetSeries.eyebrow}</p>
                  <h2>{streetSeries.title}</h2>
                  <p className="section-lede">{streetSeries.lede}</p>
                </div>
                <Link className="btn btn-light" href={`/menu/#${street.id}`}>
                  See the series
                </Link>
              </div>
              <ul className="sign-grid">
                {street.items.map((i) => (
                  <li key={i.name} className="sign-post">
                    <StreetSign name={i.name} />
                    <div className="sign-post-body">
                      {i.description ? <p>{i.description}</p> : null}
                      {formatPrice(i) ? <span className="sign-post-price">{formatPrice(i)}</span> : null}
                    </div>
                  </li>
                ))}
              </ul>
              <figure className="street-photo">
                <Photo name={SLOTS.streetStrip} sizes="(max-width: 1240px) 92vw, 1200px" />
                <figcaption>{photo(SLOTS.streetStrip).caption}, on the checkered tablecloth.</figcaption>
              </figure>
            </div>
          </section>
        </Reveal>
      ) : null}

      {/* ---------- Warning series ---------- */}
      {warningSeries && warning && featured ? (
        <Reveal>
          <section className="section section-warning">
            <div className="wrap warning-grid">
              <div>
                <p className="warning-label">
                  <span aria-hidden="true">⚠</span> {warningSeries.label}
                </p>
                <h2>{warningSeries.title}</h2>
                <HeartLine />
                <p className="warning-lede">
                  {ledeBefore}
                  <strong>{featured.name}</strong>
                  {ledeAfter.replace("{description}", featured.description?.toLowerCase() ?? "")}
                </p>
                <OrderButton className="btn btn-accent btn-lg">{warningSeries.cta}</OrderButton>
              </div>
              <ul className="warning-list" aria-label={`${warning.name} items`}>
                {warning.items.map((i, n) => (
                  <li key={i.name} style={{ ["--r" as string]: `${((n * 37) % 7) - 3}deg` }}>
                    {i.name}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>
      ) : null}

      {/* ---------- Review ---------- */}
      <Reveal>
        <section className="section paper">
          <div className="wrap">
            <figure className="review-note">
              <span className="tape tape-center" aria-hidden="true" />
              <blockquote>
                <p>“{TESTIMONIAL.quote}”</p>
              </blockquote>
              <figcaption>
                <span className="review-stars" aria-label="5 stars">
                  ★★★★★
                </span>{" "}
                {TESTIMONIAL.source}
              </figcaption>
            </figure>
          </div>
        </section>
      </Reveal>

      {/* ---------- Catering ---------- */}
      <Reveal>
        <section className="section section-amber">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Catering</p>
              <h2>{cateringTeaser.title}</h2>
              <p>{cateringTeaser.text}</p>
              <Link className="btn btn-dark btn-lg" href="/catering/">
                Build a catering quote
              </Link>
            </div>
            <div className="ticket ticket-preview" aria-hidden="true">
              <p className="ticket-head">
                {RESTAURANT_NAME.toUpperCase()}
                <br />
                CATERING ORDER
              </p>
              {ticket.rows.map((row) => (
                <p key={row.label} className="ticket-row">
                  <span>{row.label}</span>
                  <span>
                    ${row.r[0]}–{row.r[1]}
                  </span>
                </p>
              ))}
              <p className="ticket-total">
                <span>EST. TOTAL</span>
                <span>
                  ${ticket.total[0]}–${ticket.total[1]}
                </span>
              </p>
              <p className="ticket-foot">THANK YOU · SEE YOU SOON</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- Visit ---------- */}
      <Reveal>
        <section className="section">
          <div className="wrap visit-grid">
            <div>
              <p className="eyebrow">{visit.eyebrow}</p>
              <h2>{visit.title}</h2>
              <p>
                {ADDRESS_LINES[0]}, {ADDRESS_LINES[1]}. {visit.text}
              </p>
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
