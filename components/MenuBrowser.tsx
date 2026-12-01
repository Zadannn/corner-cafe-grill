"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatPrice, type MenuCategory } from "@/data/menu";
import { ORDER } from "@/data/site";
import { StreetSign } from "@/components/StreetSign";
import { Photo } from "@/components/Photo";
import { menuPhotos, photo } from "@/data/photos";

import { menuSearchPlaceholder, menuVariants as VARIANT } from "@/data/home";

/**
 * Crawlable HTML menu: every item is in the server-rendered markup.
 * Adds a sticky category tab bar (with scroll-spy), instant search,
 * and order CTAs to the primary ordering platform.
 */
export function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const tabsRef = useRef<HTMLDivElement>(null);
  const needle = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!needle) return categories;
    return categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) =>
          `${category.name} ${item.name} ${item.description ?? ""} ${item.tag ?? ""}`.toLowerCase().includes(needle),
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [categories, needle]);

  const count = visible.reduce((sum, c) => sum + c.items.length, 0);

  // Scroll-spy: highlight the tab for the section in view.
  useEffect(() => {
    const sections = visible.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [visible]);

  // Keep the active tab scrolled into view in the tab bar.
  useEffect(() => {
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    const bar = tabsRef.current;
    if (tab && bar) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className="menu-browser">
      <div className="menu-sticky">
        <div className="wrap menu-tools">
          <form role="search" className="menu-search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={menuSearchPlaceholder}
              autoComplete="off"
            />
          </form>
          <p className="menu-count" aria-live="polite">
            {needle ? `${count} match${count === 1 ? "" : "es"}` : `${count} items`}
          </p>
        </div>
        <nav className="menu-tabs" aria-label="Menu categories">
          <div className="wrap menu-tabs-row" ref={tabsRef}>
            {categories.map((c) => {
              const shown = visible.some((v) => v.id === c.id);
              return (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  data-tab={c.id}
                  className={`menu-tab${active === c.id ? " is-active" : ""}${shown ? "" : " is-muted"}`}
                  aria-current={active === c.id ? "true" : undefined}
                  aria-disabled={!shown || undefined}
                  tabIndex={shown ? undefined : -1}
                  onClick={() => setActive(c.id)}
                >
                  {c.short}
                </a>
              );
            })}
          </div>
        </nav>
      </div>

      <div className="wrap menu-list">
        {visible.length === 0 ? (
          <div className="empty-search">
            <p>Nothing matches “{query}”.</p>
            <button type="button" className="btn btn-line" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        ) : (
          visible.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="menu-section"
              data-variant={VARIANT[category.id]}
              aria-labelledby={`${category.id}-h`}
            >
              <header className="menu-section-head">
                <div>
                  {VARIANT[category.id] === "warning" ? (
                    <p className="warning-label is-small">
                      <span aria-hidden="true">⚠</span> Not for the faint of heart
                    </p>
                  ) : null}
                  {VARIANT[category.id] === "street" ? <p className="eyebrow">Named for Franklin Township</p> : null}
                  <h2 id={`${category.id}-h`}>{category.name}</h2>
                  {category.note ? <p>{category.note}</p> : null}
                </div>
                <a className="btn btn-line btn-sm" href={ORDER.primary.url} target="_blank" rel="noopener noreferrer">
                  Order {category.short}
                </a>
              </header>
              {!needle && menuPhotos[category.id]?.length ? (
                <ul className="menu-photos" aria-label={`Photos: ${category.name}`}>
                  {menuPhotos[category.id]!.map((key) => (
                    <li key={key}>
                      <figure>
                        <Photo name={key} sizes="(max-width: 699px) 62vw, (max-width: 1023px) 30vw, 240px" />
                        <figcaption>{photo(key).caption}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              ) : null}
              <ul className="board">
                {category.items.map((item) => {
                  const price = formatPrice(item);
                  return (
                    <li key={item.name} className="board-item">
                      <div className="board-line">
                        {VARIANT[category.id] === "street" ? (
                          <h3>
                            <StreetSign name={item.name} small />
                          </h3>
                        ) : (
                          <h3>{item.name}</h3>
                        )}
                        <span className="leader" aria-hidden="true" />
                        {price ? (
                          <span className="board-price">{price}</span>
                        ) : (
                          <a className="board-price is-link" href={ORDER.primary.url} target="_blank" rel="noopener noreferrer">
                            See {ORDER.primary.name}
                          </a>
                        )}
                      </div>
                      {item.description || item.tag ? (
                        <p className="board-desc">
                          {item.tag ? <span className="board-tag">{item.tag}</span> : null}
                          {item.description}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
