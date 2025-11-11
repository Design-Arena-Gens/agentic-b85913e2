import styles from "./dailyRoutine.module.css";

const routine = [
  {
    title: "Morning (45 min)",
    focus: "Input + accuracy",
    steps: [
      "15 min: Grammar micro-drill (rotate tenses, prepositions, conditionals).",
      "15 min: Listening warm-up with BBC 6 Minute English + transcript shadowing.",
      "15 min: Vocabulary review using spaced repetition cards.",
    ],
  },
  {
    title: "Afternoon (60-90 min)",
    focus: "Deep skill work",
    steps: [
      "Alternate between writing practice and reading sets each day.",
      "Use Pomodoro blocks (25 + 5) to maintain focus, log errors immediately.",
      "Weekly speaking mock replaces one deep work block.",
    ],
  },
  {
    title: "Evening (30 min)",
    focus: "Speaking + reflection",
    steps: [
      "Record a response to a Part 2 cue card; annotate strengths/weaknesses.",
      "Quick pronunciation drill focusing on intonation and connected speech.",
      "Update success journal: note one improvement and one micro-goal for tomorrow.",
    ],
  },
];

const weeklyStructure = [
  { day: "Monday", highlight: "Grammar lab + Listening Section 2 practice" },
  { day: "Tuesday", highlight: "Task 2 essay + Speaking Part 3 discussion" },
  { day: "Wednesday", highlight: "Reading Passage 2 + Pronunciation clinic" },
  { day: "Thursday", highlight: "Task 1 report + Listening Section 3 analysis" },
  { day: "Friday", highlight: "Vocabulary bank update + Speaking feedback session" },
  { day: "Saturday", highlight: "Full mini mock (Listening, Reading, Speaking)" },
  { day: "Sunday", highlight: "Rest + review error logs + light reading" },
];

export function DailyRoutine() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Consistency Blueprint</p>
        <h2>Sample Daily & Weekly Rhythm</h2>
        <p>
          Balance tutoring duties with IELTS prep by locking in short, focused
          study bursts. Adjust durations when tutoring load changes but keep the
          order: accuracy → production → reflection.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.daily}>
          <h3>Daily Flow</h3>
          <div className={styles.dailyCards}>
            {routine.map((block) => (
              <article key={block.title} className={styles.dailyCard}>
                <header>
                  <h4>{block.title}</h4>
                  <span>{block.focus}</span>
                </header>
                <ul>
                  {block.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.weekly}>
          <h3>Weekly Highlight Map</h3>
          <ul>
            {weeklyStructure.map((entry) => (
              <li key={entry.day}>
                <span>{entry.day}</span>
                <p>{entry.highlight}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

