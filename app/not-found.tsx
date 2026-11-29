import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>This page went out for delivery.</h1>
        <p>
          <Link className="text-link" href="/menu/">
            See the menu
          </Link>{" "}
          or{" "}
          <Link className="text-link" href="/">
            head home
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
