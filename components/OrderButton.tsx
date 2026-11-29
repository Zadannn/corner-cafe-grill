"use client";

import type { ReactNode } from "react";
import { ORDER } from "@/config/siteConfig";

export const OPEN_ORDER_EVENT = "open-order-drawer";

/**
 * Opens the order routing drawer. It renders as a real link to the primary
 * platform, so it still works without JavaScript and is crawlable.
 */
export function OrderButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href={ORDER.primary.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        window.dispatchEvent(new Event(OPEN_ORDER_EVENT));
      }}
    >
      {children}
    </a>
  );
}
