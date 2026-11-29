"use client";

import { useEffect, useState } from "react";
import { statusLabels } from "@/config/content";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";

/** Live open/closed pill in the restaurant's time zone. Renders nothing until hydrated. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`status-pill ${status ? (status.open ? "is-open" : "is-closed") : "is-pending"} ${className}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {status ? (
        <>
          <strong>{status.open ? statusLabels.open : status.label}</strong>
          {status.detail ? <span> · {status.open && status.label === "Closing soon" ? `closing soon, ${status.detail}` : status.detail}</span> : null}
        </>
      ) : (
        <span>{statusLabels.pending}</span>
      )}
    </span>
  );
}
