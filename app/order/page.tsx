import type { Metadata } from "next";
import { pages } from "@/config/content";
import { OrderOptions } from "@/components/OrderOptions";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: pages.order.metaTitle,
  description: pages.order.metaDescription,
  alternates: { canonical: "/order/" },
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow={pages.order.eyebrow}
        title={pages.order.title}
        lede={pages.order.lede}
      />
      <section className="section section-tight">
        <div className="wrap">
          <OrderOptions headingLevel={2} />
        </div>
      </section>
    </>
  );
}
