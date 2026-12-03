"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./Providers";
import { createClient } from "../lib/supabase/client";

export default function DeleteButton({ id }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  const { t } = useApp();

  const handleDelete = async () => {
    if (!window.confirm(t("confirmDelete"))) return;

    setBusy(true);
    setMessage("");
    const supabase = createClient();

    // RLS refuses quietly (zero rows, no error), so check a row came back
    const { data: rows, error } = await supabase
      .from("entries")
      .delete()
      .eq("id", id)
      .select("id");

    if (error || !rows || rows.length === 0) {
      console.error(error ?? "Delete removed 0 rows (RLS refused?)");
      setMessage(t("thatChangeWasntSaved"));
      setBusy(false);
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <>
      <button onClick={handleDelete} disabled={busy} className="btn-danger">
        {busy ? t("deleting") : t("delete")}
      </button>
      {message && <p className="field-error">{message}</p>}
    </>
  );
}