import { Photo } from "@/components/Photo";
import { SLOTS } from "@/data/photos";

/**
 * Header mark: the cup + crossed spatula & fork, from corner-cafe-grill-mark.jpg
 * (no address or phone in the art). Decorative; the name is live text beside it.
 * The original logo file printed the wrong phone number and is never used.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span className={`logo-mark ${className}`}>
      <Photo name={SLOTS.logoMark} sizes="72px" priority />
    </span>
  );
}

/** Footer logo: white-on-transparent version with the corrected (732) 873-3799. */
export function FooterLogo() {
  return (
    <span className="footer-logo">
      <Photo name={SLOTS.logoFooter} sizes="134px" />
    </span>
  );
}
