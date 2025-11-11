import styles from "./grammarVocabularyPlan.module.css";

const grammarFocus = [
  {
    title: "Tense Mastery Sprint (Weeks 1-4)",
    items: [
      "Timeline drill: create daily mini stories covering past → present perfect → future plans.",
      "Error lab: rewrite voice diary transcripts correcting tense slips; colour-code fixes.",
      "Resource: English Grammar in Use Units 1-15 + Perfect English Grammar tense quizzes.",
    ],
  },
  {
    title: "Complex Sentence Upgrade (Weeks 5-12)",
    items: [
      "Transform simple sentences into complex and compound forms every Tuesday/Thursday.",
      "Relative clause carousel: describe familiar objects/people using defining + non-defining clauses.",
      "Resource: Grammar for IELTS (Cambridge) Chapters 5, 8, 11 with mini writing tasks.",
    ],
  },
  {
    title: "Accuracy Polish (Weeks 13-24)",
    items: [
      "Focused micro-drills on articles, prepositions, and subject-verb agreement using error cards.",
      "Friday grammar audit: review the week’s essays and speaking transcripts for recurring mistakes.",
      "Resource: Write & Improve (Cambridge) for instant grammar feedback on essays.",
    ],
  },
];

const vocabularyPlan = [
  {
    title: "Academic Word Banks",
    description:
      "Create personalised word maps for high-frequency IELTS themes. Add Bangla translation + example sentence + collocations.",
    checklist: [
      "Education & migration",
      "Environment & climate",
      "Technology & innovation",
      "Culture & society",
      "Health & wellbeing",
    ],
  },
  {
    title: "Daily Paraphrasing",
    description:
      "Rewrite short news paragraphs in your own words. Track synonym choices and check accuracy with a grammar checker.",
    checklist: [
      "Highlight 3 key nouns/verbs → brainstorm synonyms.",
      "Replace simple adjectives (good/bad) with precise academic alternatives.",
      "Record spoken paraphrases to link speaking + vocab practice.",
    ],
  },
  {
    title: "Spaced Repetition Loop",
    description:
      "Feed new words into Anki or Quizlet decks with audio. Review for 10 minutes twice daily.",
    checklist: [
      "Tag cards by skill usage (speaking opener, writing conclusion, listening keyword).",
      "Every Sunday, promote mastered words into live speaking practice.",
      "Delete or rewrite cards that feel unnatural after real usage.",
    ],
  },
];

export function GrammarVocabularyPlan() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Accuracy Engine</p>
        <h2>Grammar & Vocabulary Growth System</h2>
        <p>
          Convert your biggest pain points into strengths by following a staged
          grammar reboot and an intentional vocabulary cycle. Keep everything in
          one notebook or digital workspace so the progress is measurable.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.grammar}>
          <h3>Grammar Sprints</h3>
          <div className={styles.grammarList}>
            {grammarFocus.map((focus) => (
              <article key={focus.title} className={styles.grammarCard}>
                <h4>{focus.title}</h4>
                <ul>
                  {focus.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.vocabulary}>
          <h3>Vocabulary Ecosystem</h3>
          <div className={styles.vocabularyList}>
            {vocabularyPlan.map((plan) => (
              <article key={plan.title} className={styles.vocabularyCard}>
                <h4>{plan.title}</h4>
                <p>{plan.description}</p>
                <ul>
                  {plan.checklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

