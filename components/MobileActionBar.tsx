import { OrderButton } from "@/components/OrderButton";
import { PHONE_TEL } from "@/config/siteConfig";

export function MobileActionBar() {
  return (
    <div className="action-bar">
      <OrderButton className="btn btn-accent">Order Pickup</OrderButton>
      <a className="btn btn-dark" href={PHONE_TEL}>
        Call Now
      </a>
    </div>
  );
}
