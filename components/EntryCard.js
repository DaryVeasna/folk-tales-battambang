"use client";

import { useApp } from "./Providers";

export default function EntryCard({
  title,
  titleKm,
  khmer, // Khmer description
  description,
  contributor,
  contributorKm,
  place,
  placeKm,
  year, // Year (language-neutral)
  photo,
  accent = "var(--yellow)",
  variant = "summary", // "summary" = list card, "detail" = opened entry
  status = null, // "pending" | "published" | "returned" (optional)
}) {
  const { t, lang } = useApp();
  const isDetail = variant === "detail";
  const statusLabel = status ? t(`status_${status}`) : null;

  // In Khmer mode each field shows its Khmer version, falling back to English if it's empty
  const km = lang === "km";
  const shownTitle = lang === 'km' && titleKm ? titleKm : (title || titleKm);
  const text = lang === "km" && khmer ? khmer : (description || khmer);
  const shownDescription = km && khmer ? khmer : description;
  const shownContributor = km && contributorKm ? contributorKm : contributor;
  const shownPlace = km && placeKm ? placeKm : place;

  const styles = {
    card: {
      padding: 28,
      backgroundColor: "var(--surface)",
      border: "3px solid var(--surface-border)",
      borderRadius: 40,
      overflow: "hidden",
      boxShadow: `0 8px 0 ${accent}`,
      color: "var(--text)",
    },
    media: {
      display: "block",
      width: "100%",
      aspectRatio: "2 / 1",
      objectFit: "contain",
      objectPosition: "center",
      borderRadius: 32,
      overflow: "hidden",
      backgroundColor: "var(--surface)",
    },
    label: {
      fontSize: 18,
      fontWeight: 500,
      margin: 0,
    },
    title: {
      fontSize: 26,
      fontWeight: 800,
      lineHeight: 1.2,
      margin: "6px 0 16px",
    },
    value: {
      fontSize: 18,
      fontWeight: 700,
      lineHeight: 1.6,
      margin: "6px 0 24px",
    },
    viewRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: statusLabel ? "space-between" : "flex-end",
    },
  };

  // Real photo if there is one, otherwise the gray placeholder block
  const media = photo ? (
    <img src={photo} alt={shownTitle} loading="lazy" style={styles.media} />
  ) : (
    <div style={styles.media} aria-hidden="true" />
  );

  if (!isDetail) {
    return (
      <div style={styles.card}>
        <div style={{ marginBottom: 20 }}>{media}</div>
        <p style={styles.label}>{t("slang")}</p>
        <p style={styles.title}>{shownTitle}</p>
        <div style={styles.viewRow}>
          <span className="view-detail">{t("viewDetail")}</span>
          {statusLabel && (
            <span className={`status-pill status-${status}`}>{statusLabel}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <p style={styles.label}>{t("slang")}</p>
      <p style={styles.title}>{shownTitle}</p>

      <p style={styles.label}>{t("description")}</p>
      <p style={styles.value}>{shownDescription}</p>

      <p style={styles.label}>{t("contributor")}</p>
      <p style={styles.value}>{shownContributor}</p>

      <p style={styles.label}>{t("place")}</p>
      <p style={styles.value}>{shownPlace}</p>

      <p style={styles.label}>{t("fieldYear")}</p>
      <p style={styles.value}>{year}</p>

      <div style={{ marginTop: 8 }}>{media}</div>
    </div>
  );
}