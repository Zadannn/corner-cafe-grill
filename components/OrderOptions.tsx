import { ORDER, PHONE_DISPLAY, PHONE_TEL } from "@/config/siteConfig";

/** ChowNow first, DoorDash second, phone third. Used by the drawer and /order/. */
export function OrderOptions({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="order-options">
      <a className="order-option is-primary" href={ORDER.primary.url} target="_blank" rel="noopener noreferrer">
        <span className="order-option-badge">Best for us · Recommended</span>
        <H>Order on {ORDER.primary.name}</H>
        <p>{ORDER.primary.pitch}</p>
        <span className="order-option-cta">
          Start pickup order <span aria-hidden="true">→</span>
        </span>
      </a>
      <a className="order-option" href={ORDER.secondary.url} target="_blank" rel="noopener noreferrer">
        <H>Delivery on {ORDER.secondary.name}</H>
        <p>{ORDER.secondary.pitch}</p>
        <span className="order-option-cta">
          Open DoorDash <span aria-hidden="true">→</span>
        </span>
      </a>
      <a className="order-option is-quiet" href={PHONE_TEL}>
        <H>Call it in</H>
        <p>Big order or special request? Call us at {PHONE_DISPLAY} and we&apos;ll have it ready.</p>
        <span className="order-option-cta">
          Call {PHONE_DISPLAY} <span aria-hidden="true">→</span>
        </span>
      </a>
    </div>
  );
}
