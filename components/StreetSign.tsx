/** Green street-name sign, used for the Local Somerset Series sandwiches. */
export function StreetSign({ name, small = false }: { name: string; small?: boolean }) {
  return (
    <span className={small ? "street-sign is-small" : "street-sign"}>
      <span className="street-sign-name">{name}</span>
    </span>
  );
}
