"use client";

import { useEffect, useRef } from "react";
import { OPEN_ORDER_EVENT } from "@/components/OrderButton";
import { OrderOptions } from "@/components/OrderOptions";

export function OrderDrawer() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => ref.current?.showModal();
    window.addEventListener(OPEN_ORDER_EVENT, open);
    return () => window.removeEventListener(OPEN_ORDER_EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      className="order-drawer"
      aria-labelledby="order-drawer-title"
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
    >
      <div className="order-drawer-inner">
        <div className="order-drawer-head">
          <div>
            <p className="eyebrow">Order online</p>
            <h2 id="order-drawer-title">How would you like it?</h2>
          </div>
          <button type="button" className="icon-btn" onClick={() => ref.current?.close()}>
            <span aria-hidden="true">×</span>
            <span className="sr-only">Close</span>
          </button>
        </div>
        <OrderOptions />
      </div>
    </dialog>
  );
}
