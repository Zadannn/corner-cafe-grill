import { HOURS, TIME_ZONE } from "@/config/siteConfig";

/** Current weekday (0–6) and minutes after midnight in the restaurant's time zone. */
export function nowInZone(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function hoursFor(day: number) {
  return HOURS.find((h) => h.day === day);
}

export type OpenStatus = { open: boolean; label: string; detail: string };

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = nowInZone(date);
  const today = hoursFor(day);
  if (today?.open && today.close) {
    const opens = toMinutes(today.open);
    const closes = toMinutes(today.close);
    if (minutes >= opens && minutes < closes) {
      const left = closes - minutes;
      return {
        open: true,
        label: left <= 60 ? "Closing soon" : "Open now",
        detail: `until ${formatTime(today.close)}`,
      };
    }
    if (minutes < opens) {
      return { open: false, label: "Closed", detail: `opens today ${formatTime(today.open)}` };
    }
  }
  for (let i = 1; i <= 7; i++) {
    const next = hoursFor((day + i) % 7);
    if (next?.open) {
      const when = i === 1 ? "tomorrow" : next.label;
      return { open: false, label: "Closed", detail: `opens ${when} ${formatTime(next.open)}` };
    }
  }
  return { open: false, label: "Closed", detail: "" };
}

/** Rows for an hours table, grouping consecutive days with identical hours. */
export function groupedHours() {
  const order = [1, 2, 3, 4, 5, 6, 0].map((d) => hoursFor(d)!);
  const rows: { days: string; time: string; dayNums: number[] }[] = [];
  for (const h of order) {
    const time = h.open && h.close ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed";
    const last = rows[rows.length - 1];
    if (last && last.time === time) {
      last.dayNums.push(h.day);
      const first = last.days.split(" – ")[0];
      last.days = `${first} – ${h.label.slice(0, 3)}`;
    } else {
      rows.push({ days: h.label.slice(0, 3), time, dayNums: [h.day] });
    }
  }
  return rows;
}
