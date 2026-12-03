import Link from "next/link";
import { redirect } from "next/navigation";
import EntryCard from "../../components/EntryCard";
import T from "../../components/T";
import { createClient } from "../../lib/supabase/server";

const accents = ["var(--yellow)", "var(--orange)", "var(--pink)"];

export default async function MyEntriesPage() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("entries")
    .select("*")
    .eq("owner", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) console.error(error);
  const entries = data ?? [];

  return (
    <div className="my-entries">
      <h1 className="form-title">
        <T k="myEntries" />
      </h1>

      {entries.length === 0 ? (
        <p className="form-subtitle">
          <T k="noEntriesYet" />{" "}
          <Link href="/contribute" className="text-link">
            <T k="addEntry" />
          </Link>
        </p>
      ) : (
        <div className="entry-grid">
          {entries.map((entry, i) => (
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
                  accent={accents[i % 3]}
                  status={entry.status}
                />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}