import styles from "./resourceLibrary.module.css";

const coreResources = [
  {
    title: "Cambridge IELTS Series (Books 15-18)",
    type: "Official Practice",
    notes:
      "Use for full tests every other week. Analyse answer explanations and copy tricky vocabulary into your notebook.",
  },
  {
    title: "IELTS Liz & IELTS Advantage",
    type: "Strategy Channels",
    notes:
      "Learn examiner expectations, sample answers, and writing structures. Summarise key techniques in your playbook.",
  },
  {
    title: "British Council Road to IELTS",
    type: "Mock Platform",
    notes:
      "Perfect for timed practice under exam-like interface. Track scores to monitor improvement trends.",
  },
  {
    title: "BBC Learning English & TED Talks",
    type: "Listening Boost",
    notes:
      "Advanced listening input that mirrors IELTS Section 4 speed. Shadow, summarise, and harvest vocabulary.",
  },
];

const digitalTools = [
  {
    name: "Grammarly / QuillBot",
    purpose: "Quick grammar checks and paraphrasing comparisons.",
  },
  {
    name: "Write & Improve (Cambridge AI)",
    purpose: "Upload essays for instant band feedback. Track progress weekly.",
  },
  {
    name: "Anki or Quizlet",
    purpose: "Spaced repetition decks with audio + sample sentences.",
  },
  {
    name: "IELTSpeaking.app or ELSA Speak",
    purpose: "Pronunciation and fluency tracking with AI analytics.",
  },
];

const checkpoints = [
  {
    label: "End of Month 1",
    target: "Listening 6.5+, Speaking 6.0",
    action: "Mini mock (Listening + Speaking) and grammar diagnostic rerun.",
  },
  {
    label: "End of Month 3",
    target: "Full mock average 6.5 with Writing 6.0",
    action: "Get tutor to mark two essays using official criteria.",
  },
  {
    label: "End of Month 5",
    target: "Full mock average 7.0",
    action: "Book official test date, intensify weak-skill drills.",
  },
];

export function ResourceLibrary() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Support System</p>
        <h2>Tools, Resources & Progress Checks</h2>
        <p>
          Combine high-quality materials with smart tracking so every study hour
          moves you closer to your European study goal. Keep all scores in a
          shared spreadsheet or Notion board.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.resources}>
          <h3>Core Materials</h3>
          <ul>
            {coreResources.map((resource) => (
              <li key={resource.title}>
                <div>
                  <h4>{resource.title}</h4>
                  <span>{resource.type}</span>
                </div>
                <p>{resource.notes}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.toolbox}>
          <h3>Digital Toolkit</h3>
          <ul>
            {digitalTools.map((tool) => (
              <li key={tool.name}>
                <span>{tool.name}</span>
                <p>{tool.purpose}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.checkpoints}>
          <h3>Accountability Checkpoints</h3>
          <ul>
            {checkpoints.map((checkpoint) => (
              <li key={checkpoint.label}>
                <div>
                  <h4>{checkpoint.label}</h4>
                  <span>{checkpoint.target}</span>
                </div>
                <p>{checkpoint.action}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

