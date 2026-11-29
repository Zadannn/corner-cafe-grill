import type { Metadata } from "next";
import { MenuBrowser } from "@/components/MenuBrowser";
import { OrderButton } from "@/components/OrderButton";
import { PageHeader } from "@/components/PageHeader";
import { menu, menuItemCount } from "@/data/menuData";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Corner Cafe & Grill menu: breakfast sandwiches with Taylor pork roll, omelettes, Heart Attack Grill, Local Somerset Series sandwiches, Best Subs in Jersey, triple deckers, cheesesteaks and more.",
  alternates: { canonical: "/menu/" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Menu"
        title="Breakfast, lunch & everything off the grill."
        lede={`${menuItemCount} items across 12 categories. Prices shown are verified from our online menu; items marked “See ChowNow” are priced at checkout.`}
      >
        <OrderButton className="btn btn-accent">Order Pickup</OrderButton>
      </PageHeader>
      <MenuBrowser categories={menu} />
    </>
  );
}
