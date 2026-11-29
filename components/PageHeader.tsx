import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div className="wrap">
        {eyebrow ? <p className="eyebrow stagger" style={{ ["--i" as string]: 0 }}>{eyebrow}</p> : null}
        <h1 className="stagger" style={{ ["--i" as string]: 1 }}>{title}</h1>
        <p className="lede stagger" style={{ ["--i" as string]: 2 }}>{lede}</p>
        {children ? <div className="page-header-actions stagger" style={{ ["--i" as string]: 3 }}>{children}</div> : null}
      </div>
    </header>
  );
}
