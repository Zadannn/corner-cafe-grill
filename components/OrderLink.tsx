import { ORDER } from "@/config/siteConfig";
import type { ReactNode } from "react";

/** Direct link to the primary (lowest-commission) ordering platform. */
export function OrderLink({
  className,
  children,
  which = "primary",
}: {
  className?: string;
  children: ReactNode;
  which?: "primary" | "secondary";
}) {
  return (
    <a className={className} href={ORDER[which].url} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
