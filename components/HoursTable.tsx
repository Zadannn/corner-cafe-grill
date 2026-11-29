"use client";

import { useEffect, useState } from "react";
import { groupedHours, nowInZone } from "@/lib/hours";

export function HoursTable() {
  const rows = groupedHours();
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(nowInZone().day), []);

  return (
    <table className="hours-table">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.days} className={today !== null && row.dayNums.includes(today) ? "is-today" : undefined}>
            <th scope="row">{row.days}</th>
            <td>{row.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
