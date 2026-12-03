"use client";

import { useState } from "react";
import { createClient } from "../lib/supabase/client";
import { useApp } from "./Providers";

export default function ReviewList({ initialEntries }) {
  const { t, lang } = useApp();
  const [entries, setEntries] = useState(initialEntries);
  const [busyId, setBusyId] = useState(null);
  const [failed, setFailed] = useState({}); // { [entryId]: true }

  // fixed time zone so the server and browser print the same time
  function formatDate(value) {
    return new Date(value).toLocaleString(lang === "km" ? "km-KH" : "en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Phnom_Penh",
    });
  }

  async function decide(id, decision) {
    if (busyId) return;
    setBusyId(id);
    setFailed((prev) => ({ ...prev, [id]: false }));

    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("review_entry", {
        entry_id: id,
        decision,
      });

      // review_entry returns false (no error) when it refuses, so check data === true
      if (error || data !== true) {
        console.error(error ?? "review_entry returned false");
        setFailed((prev) => ({ ...prev, [id]: true }));
      } else {
        setEntries((prev) => prev.filter((e) => e.id !== id));
      }
    } catch (err) {
      console.error(err);
      setFailed((prev) => ({ ...prev, [id]: true }));
    } finally {
      setBusyId(null);
    }
  }

  if (entries.length === 0) {
    return <p className="form-subtitle">{t("reviewEmpty")}</p>;
  }

  return (
    <div className="review-list">
      {entries.map((entry) => {
        const title = lang === "km" ? entry.title_km || entry.title : entry.title || entry.title_km;
        const desc = lang === "km" ? entry.khmer || entry.description : entry.description || entry.khmer;
        return (
          <article key={entry.id} className="review-card">
            {entry.photo ? (
              <img src={entry.photo} alt={title} className="review-photo" />
            ) : (
              <div className="review-photo" aria-hidden="true" />
            )}

            <p className="review-label">{t("reviewTitle")}</p>
            <p className="review-title">{title}</p>

            <p className="review-label">{t("description")}</p>
            <p className="review-value">{desc}</p>

            <div className="review-meta">
              <div>
                <p className="review-label">{t("contributor")}</p>
                <p className="review-value">{entry.contributor}</p>
              </div>
              <div>
                <p className="review-label">{t("place")}</p>
                <p className="review-value">{entry.place}</p>
              </div>
              <div>
                <p className="review-label">{t("fieldYear")}</p>
                <p className="review-value">{entry.year}</p>
              </div>
              <div>
                <p className="review-label">{t("reviewSubmitted")}</p>
                <p className="review-value">{formatDate(entry.created_at)}</p>
              </div>
            </div>

            <div className="review-actions">
              <button
                className="btn-primary"
                disabled={busyId !== null}
                onClick={() => decide(entry.id, "published")}
              >
                {t("reviewPublish")}
              </button>
              <button
                className="btn-danger"
                disabled={busyId !== null}
                onClick={() => decide(entry.id, "returned")}
              >
                {t("reviewReturn")}
              </button>
            </div>

            {failed[entry.id] && <p className="field-error">{t("reviewLoadFailed")}</p>}
          </article>
        );
      })}
    </div>
  );
}