import type { Metadata } from "next";
import { OrderOptions } from "@/components/OrderOptions";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Order Online",
  description: "Order Corner Cafe & Grill for pickup or delivery. Ordering on ChowNow goes straight to our kitchen.",
  alternates: { canonical: "/order/" },
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Order online"
        title="Hungry? We'll have it ready."
        lede="Ordering on ChowNow goes straight to our kitchen and saves us the big delivery-app fees, which keeps our prices fair. Thank you for ordering direct."
      />
      <section className="section section-tight">
        <div className="wrap">
          <OrderOptions headingLevel={2} />
        </div>
      </section>
    </>
  );
}
