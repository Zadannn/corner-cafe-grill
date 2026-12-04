import { RATINGS } from "@/data/site";

export function RatingStrip() {
  return (
    <ul className="rating-strip" aria-label="Ratings">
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
    </ul>
  );
}
