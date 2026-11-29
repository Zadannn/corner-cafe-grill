import Link from "next/link";
import { HeartLine } from "@/components/HeartLine";
import { HoursTable } from "@/components/HoursTable";
import { Marquee } from "@/components/Marquee";
import { OpenStatus } from "@/components/OpenStatus";
import { OrderButton } from "@/components/OrderButton";
import { RatingStrip } from "@/components/RatingStrip";
import { Reveal } from "@/components/Reveal";
import { Stamp } from "@/components/Stamp";
import { StreetSign } from "@/components/StreetSign";
import { cateringAddOns, cateringPackages } from "@/data/catering";
import { formatPrice, menu, menuItemCount } from "@/data/menu";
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

const tickerItems = [
  "Taylor pork roll, egg & cheese",
  "Best Subs in Jersey",
  "Cardiac Arrest Burger",
  "Sloppy Joe triple decker",
  "House cheesesteak",
  "Homemade potato & macaroni salad",
  "Corn nuggets",
  "Breakfast from 6:30 AM",
] as const;

const counter = [
  {
    id: "breakfast-sandwiches",
    pick: "Meat, Egg & Cheese",
    note: "Taylor pork roll, bacon, sausage or ham. On a kaiser roll, the Jersey way.",
  },
  {
    id: "subs",
    pick: "Italian Sub",
    note: "Half or whole, plain or with THE WORKS. Eighteen ways to build one.",
  },
  {
    id: "triple-deckers",
    pick: "Sloppy Joe Triple Decker",
    note: "The North Jersey deli classic, stacked three high.",
  },
] as const;

/** Sample ticket on the home page, computed from the real estimator data. */
function sampleTicket(guests = 25) {
  const r5 = (n: number) => Math.round(n / 5) * 5;
  const range = ([lo, hi]: [number, number]) => [r5(lo * guests), r5(hi * guests)] as const;
  const trays = cateringPackages.find((p) => p.id === "sandwich-trays")!;
  const sides = cateringAddOns.find((a) => a.id === "sides")!;
  const drinks = cateringAddOns.find((a) => a.id === "drinks")!;
  const rows = [
    { label: `${guests} × ${trays.name}`, r: range(trays.perPerson) },
    { label: "+ Homemade sides", r: range(sides.perPerson) },
    { label: "+ Drinks", r: range(drinks.perPerson) },
  ];
  const total: [number, number] = [0, 0];
  for (const row of rows) {
    total[0] += row.r[0];
    total[1] += row.r[1];
  }
  return { rows, total };
}

function cat(id: string) {
  return menu.find((c) => c.id === id)!;
}

export default function HomePage() {
  const local = cat("local-somerset");
  const heart = cat("heart-attack-grill");
  const cardiac = heart.items.find((i) => i.name === "Cardiac Arrest Burger")!;
  const ticket = sampleTicket();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero paper">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hand-note stagger" style={{ ["--i" as string]: 0 }}>
              Family-owned · made with love on Amwell Rd
            </p>
            <h1 className="hero-title stagger" style={{ ["--i" as string]: 1 }}>
              Pork roll, egg <span className="amp">&amp;</span> cheese.
              <span className="hero-title-sub">Ranked #12 in all of New Jersey.</span>
            </h1>
            <p className="lede stagger" style={{ ["--i" as string]: 2 }}>
              Somerset&apos;s neighborhood breakfast &amp; lunch deli. Hot off the griddle from 6:30, with
              sandwiches named after the Franklin Township streets we call home.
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
            <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} width={800} height={600} fetchPriority="high" />
            <Stamp className="hero-stamp" center="#12" ring="BEST PORK ROLL IN NEW JERSEY ★ ONLYINYOURSTATE ★ " />
          </figure>
        </div>
      </section>

      <Marquee items={tickerItems} />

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
                <p className="eyebrow">At the counter</p>
                <h2>What Somerset orders.</h2>
              </div>
              <Link className="btn btn-line" href="/menu/">
                Full menu
              </Link>
            </div>
            <div className="counter-grid">
              {counter.map((c) => {
                const category = cat(c.id);
                const item = category.items.find((i) => i.name === c.pick)!;
                return (
                  <Link key={c.id} href={`/menu/#${c.id}`} className="board-card">
                    <span className="board-card-cat">{category.name}</span>
                    <span className="board-card-line">
                      <strong>{item.name}</strong>
                      <span className="leader" aria-hidden="true" />
                      <span className="board-card-price">{formatPrice(item)}</span>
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

      {/* ---------- Local Somerset Series ---------- */}
      <Reveal>
        <section className="section section-street">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">The Local Somerset Series</p>
                <h2>Order by street name.</h2>
                <p className="section-lede">
                  Every specialty sandwich is named for a road, school or neighborhood in Franklin Township. Find your
                  corner.
                </p>
              </div>
              <Link className="btn btn-light" href="/menu/#local-somerset">
                See the series
              </Link>
            </div>
            <ul className="sign-grid">
              {local.items.map((item) => (
                <li key={item.name} className="sign-post">
                  <StreetSign name={item.name} />
                  <div className="sign-post-body">
                    <p>{item.description}</p>
                    <span className="sign-post-price">{formatPrice(item)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* ---------- Heart Attack Grill ---------- */}
      <Reveal>
        <section className="section section-warning">
          <div className="wrap warning-grid">
            <div>
              <p className="warning-label">
                <span aria-hidden="true">⚠</span> Warning: not for the faint of heart
              </p>
              <h2>The Heart Attack Grill.</h2>
              <HeartLine />
              <p className="warning-lede">
                Our signature indulgent creations. Start with the <strong>{cardiac.name}</strong>:{" "}
                {cardiac.description?.toLowerCase()} Work up to the Quadruple Bypass. Finish with a 2 lb Runny
                Bucket, if you dare.
              </p>
              <OrderButton className="btn btn-accent btn-lg">Order if you dare</OrderButton>
            </div>
            <ul className="warning-list" aria-label="Heart Attack Grill items">
              {heart.items.map((item, i) => (
                <li key={item.name} style={{ ["--r" as string]: `${((i * 37) % 7) - 3}deg` }}>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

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
              <h2>Feeding the office? Price it in 30 seconds.</h2>
              <p>
                Breakfast platters, sandwich trays, party subs and hot lunch for 10 to 150 people. Build your order,
                get an instant estimate, then call to lock it in. Rated 5.0★ on ezCater.
              </p>
              <Link className="btn btn-dark btn-lg" href="/catering/">
                Build a catering quote
              </Link>
            </div>
            <div className="ticket ticket-preview" aria-hidden="true">
              <p className="ticket-head">
                CORNER CAFE &amp; GRILL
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
              <p className="ticket-foot">THANK YOU · SEE YOU AT THE CORNER</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ---------- Visit ---------- */}
      <Reveal>
        <section className="section">
          <div className="wrap visit-grid">
            <div>
              <p className="eyebrow">Find the corner</p>
              <h2>1695 Amwell Road.</h2>
              <p>
                {ADDRESS_LINES[0]}, {ADDRESS_LINES[1]}. Free parking lot out front, plus street parking and a
                wheelchair-accessible entrance.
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
