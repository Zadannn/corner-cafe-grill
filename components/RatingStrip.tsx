import { ACCOLADE, RATINGS } from "@/config/siteConfig";

export function RatingStrip() {
  return (
    <ul className="rating-strip" aria-label="Ratings and recognition">
      {RATINGS.map((r) => (
        <li key={r.source}>
          <a href={r.url} target="_blank" rel="noopener noreferrer">
            <span className="rating-score">
              {r.score}
              <span aria-hidden="true">★</span>
              <span className="sr-only"> stars</span>
            </span>
            <span className="rating-meta">
              <strong>{r.source}</strong> {r.detail}
            </span>
          </a>
        </li>
      ))}
      <li className="is-accolade">
        <a href={ACCOLADE.url} target="_blank" rel="noopener noreferrer">
          <span className="rating-score">{ACCOLADE.badge}</span>
          <span className="rating-meta">
            <strong>{ACCOLADE.badgeLine1}</strong> {ACCOLADE.badgeLine2}
          </span>
        </a>
      </li>
    </ul>
  );
}
