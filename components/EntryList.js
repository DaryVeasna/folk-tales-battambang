"use client";

import { useRef, useState } from "react";
import EntryCard from "./EntryCard";
import Link from "next/link";
import { useApp } from "./Providers";

const accents = ["var(--yellow)", "var(--orange)", "var(--pink)"];
const PER_PAGE = 6;

export default function EntryList({ entries }) {
  const { t } = useApp();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const q = query.trim().toLowerCase();

  const filtered =
    q === ""
      ? entries
      : entries.filter((entry) =>
          [
            entry.title,
            entry.title_km,
            entry.description,
            entry.khmer,
            entry.contributor,
          ]
            .filter(Boolean)
            .some((field) => field.toLowerCase().includes(q))
        );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);

  const goTo = (n) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const styles = {
    searchWrap: {
      marginTop: 48,
      marginBottom: 32,
    },
    empty: {
      color: "var(--muted)",
      fontSize: 18,
      fontWeight: 600,
      marginTop: 32,
    },
  };

  return (
    <div ref={topRef} style={{ scrollMarginTop: 24 }}>
      <div style={styles.searchWrap}>
        <input
          type="text"
          className="search-input"
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <p style={styles.empty}>{t("noResults")}</p>
      ) : (
        <>
          <div className="entry-grid">
            {visible.map((entry, i) => (
              <div key={entry.id} className="entry-item">
                <Link href={`/entries/${entry.id}`} className="entry-link">
                  <EntryCard
                    title={entry.title}
                    titleKm={entry.title_km}
                    khmer={entry.khmer}
                    description={entry.description}
                    contributor={entry.contributor}
                    contributorKm={entry.contributor_km}
                    place={entry.place}
                    placeKm={entry.place_km}
                    photo={entry.photo}
                    accent={accents[(start + i) % 3]}
                  />
                </Link>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              <button
                className="page-btn"
                onClick={() => goTo(current - 1)}
                disabled={current === 1}
              >
                {t("prev")}
              </button>

              {Array.from({ length: totalPages }, (_, n) => n + 1).map((n) => (
                <button
                  key={n}
                  className="page-btn"
                  onClick={() => goTo(n)}
                  aria-current={n === current ? "page" : undefined}
                >
                  {n}
                </button>
              ))}

              <button
                className="page-btn"
                onClick={() => goTo(current + 1)}
                disabled={current === totalPages}
              >
                {t("next")}
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}