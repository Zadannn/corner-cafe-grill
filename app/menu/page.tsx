import type { Metadata } from "next";
import { pages } from "@/config/content";
import { MenuBrowser } from "@/components/MenuBrowser";
import { OrderButton } from "@/components/OrderButton";
import { PageHeader } from "@/components/PageHeader";
import { menu, menuItemCount } from "@/data/menuData";

export const metadata: Metadata = {
  title: pages.menu.metaTitle,
  description: pages.menu.metaDescription,
  alternates: { canonical: "/menu/" },
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow={pages.menu.eyebrow}
        title={pages.menu.title}
        lede={pages.menu.lede.replace("{count}", String(menuItemCount)).replace("{categories}", String(menu.length))}
      >
        <OrderButton className="btn btn-accent">Order Pickup</OrderButton>
      </PageHeader>
      <MenuBrowser categories={menu} />
    </>
  );
}
