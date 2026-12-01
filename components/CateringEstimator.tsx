"use client";

import { useMemo, useState } from "react";
import {
  CATERING_LEAD_DAYS,
  cateringAddOns,
  cateringPackages,
  DELIVERY_NOTE,
  ESTIMATE_DISCLAIMER,
  GUESTS,
} from "@/data/catering";
import { Photo } from "@/components/Photo";
import { cateringPhotos } from "@/data/photos";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, RESTAURANT_NAME } from "@/data/site";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function minDate() {
  const d = new Date();
  d.setDate(d.getDate() + CATERING_LEAD_DAYS);
  return d.toISOString().slice(0, 10);
}

export function CateringEstimator() {
  const [guests, setGuests] = useState<number>(GUESTS.initial);
  const [packages, setPackages] = useState<string[]>(["sandwich-trays"]);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const estimate = useMemo(() => {
    const picked = cateringPackages.filter((p) => packages.includes(p.id));
    if (picked.length === 0) return null;
    // Guests split across the chosen packages; add-ons apply to everyone.
    const share = guests / picked.length;
    let low = picked.reduce((s, p) => s + p.perPerson[0] * share, 0);
    let high = picked.reduce((s, p) => s + p.perPerson[1] * share, 0);
    for (const a of cateringAddOns.filter((a) => addOns.includes(a.id))) {
      low += a.perPerson[0] * guests;
      high += a.perPerson[1] * guests;
    }
    const round = (n: number) => Math.round(n / 5) * 5;
    return { low: round(low), high: round(high), perLow: low / guests, perHigh: high / guests };
  }, [guests, packages, addOns]);

  const summary = useMemo(() => {
    const pk = cateringPackages.filter((p) => packages.includes(p.id)).map((p) => p.name);
    const ad = cateringAddOns.filter((a) => addOns.includes(a.id)).map((a) => a.name);
    const lines = [
      `Catering inquiry for ${RESTAURANT_NAME}`,
      `Name: ${name || "—"}${company ? ` (${company})` : ""}`,
      `Phone: ${phone || "—"}`,
      `Event date: ${date || "TBD"}`,
      `Guests: ${guests}`,
      `${mode === "delivery" ? "Delivery" : "Pickup"}`,
      `Menu: ${pk.join(", ") || "—"}`,
      ad.length ? `Add-ons: ${ad.join(", ")}` : "",
      estimate ? `Estimated range: ${money(estimate.low)} – ${money(estimate.high)}` : "",
      notes ? `Notes: ${notes}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }, [name, company, phone, date, guests, mode, packages, addOns, estimate, notes]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const fill = ((guests - GUESTS.min) / (GUESTS.max - GUESTS.min)) * 100;

  return (
    <div className="estimator">
      <form className="estimator-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>
            <span className="step">1</span> How many people?
          </legend>
          <div className="guest-row">
            <input
              type="range"
              min={GUESTS.min}
              max={GUESTS.max}
              step={GUESTS.step}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              aria-label="Number of guests"
              style={{ ["--fill" as string]: `${fill}%` }}
            />
            <label className="guest-number">
              <span className="sr-only">Guests</span>
              <input
                type="number"
                min={GUESTS.min}
                max={GUESTS.max}
                value={guests}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (!Number.isNaN(v)) setGuests(Math.min(GUESTS.max, Math.max(GUESTS.min, v)));
                }}
              />
              guests
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span className="step">2</span> What should we bring?
          </legend>
          <div className="choice-grid">
            {cateringPackages.map((p) => (
              <label
                key={p.id}
                className={`choice${packages.includes(p.id) ? " is-on" : ""}${cateringPhotos[p.id] ? " has-photo" : ""}`}
              >
                {cateringPhotos[p.id] ? (
                  <span className="choice-photo">
                    <Photo name={cateringPhotos[p.id]!} sizes="(max-width: 767px) 88vw, 300px" />
                  </span>
                ) : null}
                <input type="checkbox" checked={packages.includes(p.id)} onChange={() => toggle(packages, setPackages, p.id)} />
                <span className="choice-name">{p.name}</span>
                <span className="choice-desc">{p.description}</span>
                <span className="choice-price">
                  ~{money(p.perPerson[0])}–{money(p.perPerson[1])} / person
                </span>
              </label>
            ))}
          </div>
          <div className="addon-row">
            {cateringAddOns.map((a) => (
              <label key={a.id} className={addOns.includes(a.id) ? "chip is-on" : "chip"}>
                <input type="checkbox" checked={addOns.includes(a.id)} onChange={() => toggle(addOns, setAddOns, a.id)} />+ {a.name}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span className="step">3</span> When & how?
          </legend>
          <div className="form-grid">
            <label>
              Event date
              <input type="date" min={minDate()} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <div className="segmented" role="radiogroup" aria-label="Pickup or delivery">
              {(["pickup", "delivery"] as const).map((m) => (
                <label key={m} className={mode === m ? "is-on" : undefined}>
                  <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} />
                  {m === "pickup" ? "Pickup" : "Delivery"}
                </label>
              ))}
            </div>
            <label>
              Your name
              <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              Company <span className="optional">(optional)</span>
              <input type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
            </label>
            <label>
              Phone
              <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <label className="form-wide">
              Notes, allergies or dietary needs
              <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </label>
          </div>
        </fieldset>
      </form>

      <aside className="estimate-card ticket" aria-live="polite">
        <p className="ticket-head">
          CORNER CAFE &amp; GRILL
          <br />
          CATERING ESTIMATE
        </p>
        <p className="eyebrow">Your estimate</p>
        {estimate ? (
          <>
            <p className="estimate-range">
              {money(estimate.low)} <span>–</span> {money(estimate.high)}
            </p>
            <p className="estimate-per">
              about {money(estimate.perLow)}–{money(estimate.perHigh)} per guest · {guests} guests
            </p>
          </>
        ) : (
          <p className="estimate-range is-empty">Pick at least one item</p>
        )}
        {mode === "delivery" ? <p className="fine-print">{DELIVERY_NOTE}</p> : null}
        <pre className="estimate-summary">{summary}</pre>
        <div className="estimate-actions">
          <a className="btn btn-accent" href={PHONE_TEL}>
            Call to book · {PHONE_DISPLAY}
          </a>
          {EMAIL ? (
            <a
              className="btn btn-line"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Catering inquiry")}&body=${encodeURIComponent(summary)}`}
            >
              Email this quote
            </a>
          ) : null}
          <button type="button" className="btn btn-line" onClick={copy}>
            {copied ? "Copied ✓" : "Copy summary"}
          </button>
        </div>
        <p className="fine-print">{ESTIMATE_DISCLAIMER} Nothing is sent until you call or email us.</p>
      </aside>
    </div>
  );
}
