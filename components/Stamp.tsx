/** Circular rubber-stamp badge with text on a path and a big centre label. */
export function Stamp({ center, ring, className = "" }: { center: string; ring: string; className?: string }) {
  const id = `stamp-${center.replace(/\W/g, "")}`;
  return (
    <div className={`stamp ${className}`} role="img" aria-label={`${center} ${ring}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" className="stamp-ring" />
        <circle cx="100" cy="100" r="58" className="stamp-inner" />
        <g className="stamp-spin">
          <text className="stamp-ring-text">
            <textPath href={`#${id}`} startOffset="0">
              {ring}
            </textPath>
          </text>
        </g>
        <text x="100" y="114" textAnchor="middle" className="stamp-center">
          {center}
        </text>
      </svg>
    </div>
  );
}
