"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";
import { useApp } from "./Providers";

const TEXT_FIELDS_EN = [
  { name: "title", labelKey: "fieldTitle", max: 100, optional: true },
  { name: "description", labelKey: "fieldDescEn", max: 500, multiline: true, optional: true },
  { name: "contributor", labelKey: "contributor", max: 50 },
  { name: "place", labelKey: "place", max: 50 },
  { name: "year", labelKey: "fieldYear" },
];

const TEXT_FIELDS_KM = [
  { name: "title_km", labelKey: "fieldTitleKm", max: 100 },
  { name: "khmer", labelKey: "fieldKhmer", max: 500, multiline: true },
  { name: "contributor_km", labelKey: "contributor", max: 50 },
  { name: "place_km", labelKey: "place", max: 50 },
  { name: "year", labelKey: "fieldYear" },
];

// the extension comes from the checked file type, never from the file's own name
const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

function validateText(field, value) {
  const text = typeof value === "string" ? value.trim() : "";
  if (text === "") return field.optional ? null : t("errRequired");
  if (field.max && text.length > field.max) {
    return t("errMax", { n: field.max });
  }
  if (field.name === "year") {
    if (!/^\d{4}$/.test(text)) return t("errYear4");
    const num = parseInt(text, 10);
    const thisYear = new Date().getFullYear();
    if (num < 1900 || num > thisYear) {
      return t("errYearRange", { min: 1900, max: thisYear });
    }
  }
  return null;
}

function validatePhoto(file, required) {
  if (!file) return required ? t("errPhotoRequired") : null;
  if (!EXTENSIONS[file.type]) return t("errPhotoType");
  if (file.size > MAX_FILE_SIZE) return t("errPhotoSize");
  return null;
}

export default function EntryForm({ entry = null }) {
  const isEdit = entry !== null;

  const [formData, setFormData] = useState({
    title: entry?.title ?? "",
    title_km: entry?.title_km ?? "",
    description: entry?.description ?? "",
    khmer: entry?.khmer ?? "",
    contributor: entry?.contributor ?? "",
    contributor_km: entry?.contributor_km ?? "",
    place: entry?.place ?? "",
    place_km: entry?.place_km ?? "",
    year: entry?.year ?? "",
    photo: null,
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [user, setUser] = useState(undefined); // undefined = checking, null = logged out
  const router = useRouter();
  const { t, lang } = useApp();
  const [selectedFileName, setSelectedFileName] = useState("");

  // Only show fields for the language the user is currently viewing
  const fields = lang === "km" ? TEXT_FIELDS_KM : TEXT_FIELDS_EN;

  // When switching language, clear the other language's fields so stale data
  // isn't accidentally submitted with the entry
  useEffect(() => {
    setFormData((prev) => {
      if (lang === "km") {
        return {
          ...prev,
          title: "",
          description: "",
          contributor: "",
          place: "",
        };
      }
      return {
        ...prev,
        title_km: "",
        khmer: "",
        contributor_km: "",
        place_km: "",
      };
    });
  }, [lang]);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
    });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files?.[0] || null : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (type === "file") {
      setSelectedFileName(files?.[0]?.name ?? "");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // 1. validate everything before anything is sent
    const newErrors = {};
    for (const field of fields) {
      const message = validateText(field, formData[field.name]);
      if (message) newErrors[field.name] = message;
    }
    const photoMessage = validatePhoto(formData.photo, !isEdit);
    if (photoMessage) newErrors.photo = photoMessage;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    setFormError("");
    const supabase = createClient();
    let uploadedPath = null;

    try {
      // 2. the user comes from the session, never from the form
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) {
        console.error(userError);
        setFormError(t("errSession"));
        return;
      }
      const userId = userData.user.id;

      // 3. upload a new photo if one was chosen: <user id>/<random uuid>.<ext>
      let photoUrl = entry?.photo ?? null;
      if (formData.photo) {
        const file = formData.photo;
        const path = `${userId}/${crypto.randomUUID()}.${EXTENSIONS[file.type]}`;
        const { error: uploadError } = await supabase.storage
          .from("photos")
          .upload(path, file, { contentType: file.type });
        if (uploadError) {
          console.error(uploadError);
          setFormError(t("errUpload"));
          return;
        }
        uploadedPath = path;
        photoUrl = supabase.storage.from("photos").getPublicUrl(path).data.publicUrl;
      }

      // Only save the fields for the language the user is viewing;
      // the other language's columns are stored empty.
      const isKm = lang === "km";
      const values = {
        title: isKm ? "" : formData.title.trim(),
        title_km: isKm ? formData.title_km.trim() : "",
        description: isKm ? "" : formData.description.trim(),
        khmer: isKm ? formData.khmer.trim() : "",
        contributor: isKm ? "" : formData.contributor.trim(),
        contributor_km: isKm ? formData.contributor_km.trim() : "",
        place: isKm ? "" : formData.place.trim(),
        place_km: isKm ? formData.place_km.trim() : "",
        year: formData.year.trim(),
        photo: photoUrl,
      };

      if (isEdit) {
        // 4a. update: named columns, owner is never changed.
        // RLS refuses quietly (zero rows, no error), so check a row came back.
        const { data: isReviewer } = await supabase.rpc('is_reviewer');
        const updateValues = { ...values };
        if (!isReviewer) updateValues.status = 'pending';
        const { data: rows, error: updateError } = await supabase
          .from("entries")
          .update(updateValues)
          .eq("id", entry.id)
          .select("id");
        if (updateError || !rows || rows.length === 0) {
          console.error(updateError ?? "Update changed 0 rows (RLS refused?)");
          if (uploadedPath) await supabase.storage.from("photos").remove([uploadedPath]);
          setFormError(t("thatChangeWasntSaved"));
          return;
        }
        router.push(`/entries/${entry.id}`);
        router.refresh();
      } else {
        // 4b. insert: named columns only, owner from the session
        const { data: row, error: insertError } = await supabase
          .from("entries")
          .insert({ ...values, owner: userId })
          .select("id")
          .single();
        if (insertError || !row) {
          console.error(insertError);
          if (uploadedPath) await supabase.storage.from("photos").remove([uploadedPath]);
          setFormError(t("errEntryNotSaved"));
          return;
        }
        router.push(`/entries/${row.id}`);
      }
    } catch (err) {
      console.error(err);
      setFormError(t("errGeneric"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (user === undefined) {
    return (
      <main className="form-wrap wide">
        <p className="form-subtitle">{t("quizLoading")}</p>
      </main>
    );
  }

  if (user === null) {
    return (
      <main className="form-wrap wide">
        <div className="prompt-card">
          <p>
            {t("needLoginContribute")}
          </p>
          <Link href="/login" className="text-link">
            {t("login")}
          </Link>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="form-wrap wide">
        <p className="form-subtitle">{t("processing")}</p>
        <p>
          <Link href="/my-entries" className="text-link">
            {t("viewMyEntries")}
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="form-wrap wide">
      <h1 className="form-title">{isEdit ? t("formTitleEdit") : t("formTitleNew")}</h1>
      <p className="form-subtitle">
        {isEdit ? t("formSubEdit") : t("formSubNew")}
      </p>

      <form className="entry-form" onSubmit={handleSubmit} noValidate>
        {fields.map((field) => {
          const Tag = field.multiline ? "textarea" : "input";
          return (
            <div key={field.name} className="field">
              <label htmlFor={field.name} className="field-label">
                {t(field.labelKey)}
              </label>
              <Tag
                id={field.name}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                rows={field.multiline ? 4 : undefined}
                className={`field-input${errors[field.name] ? " has-error" : ""}`}
              />
              <p className="field-error">{errors[field.name] || ""}</p>
            </div>
          );
        })}

        <div className="field">
          <label htmlFor="photo" className="field-label">
            {t("fieldPhoto")}
          </label>
          {isEdit && (
            <p className="field-hint">
              {t("photoHintEdit")}
            </p>
          )}
          <input
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            className={`file-input${errors.photo ? " has-error" : ""}`}
          />
          <p className="field-error">{errors.photo || ""}</p>
        </div>

        {formError && <p className="field-error">{formError}</p>}

        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? t("saving") : isEdit ? t("saveChanges") : t("submitEntry")}
        </button>
      </form>
    </main>
  );
}


