import { createClient } from "../../lib/supabase/server";
import ReviewList from "../../components/ReviewList";
import Tr from "../../components/T";

export default async function ReviewPage() {
  const supabase = await createClient();

  // politeness: the database is the real gate (review_entry refuses non-reviewers)
  const { data: isReviewer } = await supabase.rpc("is_reviewer");

  if (isReviewer !== true) {
    return (
      <main className="form-wrap">
        <p className="form-subtitle"><Tr k="reviewNotReviewer" /></p>
      </main>
    );
  }

  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true }); // oldest first

  if (error) {
    console.error(error);
    return (
      <main className="form-wrap">
        <p className="form-subtitle"><Tr k="reviewLoadFailed" /></p>
      </main>
    );
  }

  return (
    <div className="review-wrap">
      <h1 className="form-title"><Tr k="reviewQueue" /></h1>
      <ReviewList initialEntries={data ?? []} />
    </div>
  );
}