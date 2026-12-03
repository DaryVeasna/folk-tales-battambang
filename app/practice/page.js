import { createClient } from "../../lib/supabase/server";
import Quiz from "../../components/Quiz";
import T from "../../components/T";

export default async function PracticePage() {
  const supabase = await createClient();

  const { data: entries, error } = await supabase
    .from("entries")
    .select("id, title, title_km, khmer, description")
    .eq("status", "published");

  if (error) {
    return <p><T k="couldNotLoadEntries" /></p>;
  }

  if (!entries || entries.length < 4) {
    return <p><T k="notEnoughEntries" /></p>;
  }

  return <Quiz entries={entries} />;
}