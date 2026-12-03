"use client";

import { useEffect, useState } from "react";
import { useApp } from "./Providers";

const ROUND_SIZE = 5;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A round stores whole entries, so text can be chosen at render time
// (that way the language toggle works mid-quiz).
function buildRound(entries) {
  return shuffle(entries)
    .slice(0, Math.min(ROUND_SIZE, entries.length))
    .map((entry) => {
      const distractors = shuffle(entries.filter((e) => e.id !== entry.id)).slice(0, 3);
      return {
        entry,
        correctId: entry.id,
        options: shuffle([entry, ...distractors]),
      };
    });
}

export default function Quiz({ entries }) {
  const { t, lang } = useApp();
  // Built after mount so server and client HTML match (avoids hydration mismatch)
  const [round, setRound] = useState(null);
  const [index, setIndex] = useState(0);
  const [pickedId, setPickedId] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setRound(buildRound(entries));
  }, [entries]);

  const textOf = (e) => (lang === "km" && e.khmer ? e.khmer : e.description);
  const titleOf = (e) => (lang === "km" && e.title_km ? e.title_km : e.title);

  if (!round) return <p className="quiz">{t("quizLoading")}</p>;

  const finished = index >= round.length;
  const q = round[index];

  function choose(id) {
    if (pickedId !== null) return;
    setPickedId(id);
    if (id === q.correctId) setScore((s) => s + 1);
  }

  function next() {
    setPickedId(null);
    setIndex((i) => i + 1);
  }

  function restart() {
    setRound(buildRound(entries));
    setIndex(0);
    setPickedId(null);
    setScore(0);
  }

  if (finished) {
    return (
      <div className="quiz">
        <h2 className="quiz-word">{t("quizFinished")}</h2>
        <p className="quiz-prompt">
          {t("quizScore")} {score} / {round.length}
        </p>
        <button className="btn-primary" onClick={restart}>
          {t("quizPlayAgain")}
        </button>
      </div>
    );
  }

  return (
    <div className="quiz">
      <p className="quiz-progress">
        {t("quizQuestion")} {index + 1} / {round.length}
      </p>

      <h2 className="quiz-word">{titleOf(q.entry)}</h2>
      <p className="quiz-prompt">{t("quizPrompt")}</p>

      <div className="quiz-options">
        {q.options.map((opt) => {
          let state = "";
          if (pickedId !== null) {
            if (opt.id === q.correctId) state = "correct";
            else if (opt.id === pickedId) state = "wrong";
          }
          return (
            <button
              key={opt.id}
              className={`quiz-option ${state}`}
              onClick={() => choose(opt.id)}
              disabled={pickedId !== null}
            >
              {textOf(opt)}
            </button>
          );
        })}
      </div>

      {pickedId !== null && (
        <button className="btn-primary" onClick={next}>
          {index + 1 === round.length ? t("quizSeeScore") : t("quizNext")}
        </button>
      )}
    </div>
  );
}