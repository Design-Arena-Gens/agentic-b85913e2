import styles from "./skillFocusGrid.module.css";

type Skill = {
  id: string;
  title: string;
  targetBand: string;
  painPoints: string[];
  weeklyHabits: string[];
  upgradeMoves: string[];
};

const skills: Skill[] = [
  {
    id: "speaking",
    title: "Speaking (Priority #1)",
    targetBand: "Band 7.0",
    painPoints: [
      "Confidence dips mid-answer",
      "Limited pronunciation control",
      "Ideas run dry in Part 2 & 3",
    ],
    weeklyHabits: [
      "Daily 20-minute voice diary + AI feedback (ELSA Speak / IELTSpeaking.app).",
      "Shadow band-9 answers 3x per week focusing on stress and chunking.",
      "Partner simulation every weekend (Part 2 → follow-up probing).",
    ],
    upgradeMoves: [
      "Build a toolbox of filler phrases to buy thinking time (e.g., ‘From my perspective…’).",
      "Use answer layering: direct response → explanation → example → future impact.",
      "Record and annotate pronunciation targets (ending sounds, word stress).",
    ],
  },
  {
    id: "writing",
    title: "Writing",
    targetBand: "Band 6.5 → 7.0",
    painPoints: [
      "Unclear structure in Task 2",
      "Limited academic vocabulary",
      "Grammar slips in complex sentences",
    ],
    weeklyHabits: [
      "Two Task 2 essays + one Task 1 report with timed planning.",
      "Rewrite introductions & conclusions using examiner vocabulary.",
      "Peer/tutor feedback loop within 24 hours; log errors + improved versions.",
    ],
    upgradeMoves: [
      "Use paragraph formula: idea sentence → development → example → mini conclusion.",
      "Collect band 7 topic sentences by theme and adapt them to new prompts.",
      "Apply grammar spotlight days (conditionals Monday, complex noun phrases Wednesday, etc.).",
    ],
  },
  {
    id: "listening",
    title: "Listening",
    targetBand: "Band 7.5",
    painPoints: [
      "Losing track in fast academic talks",
      "Missing paraphrased keywords",
      "Weak note-taking system",
    ],
    weeklyHabits: [
      "Active listening sprints: TED-Ed + IELTS Section 4 twice weekly.",
      "Cornell notes once per practice—compare with transcripts and highlight misses.",
      "Drill prediction: underline keywords before audio, guess synonyms quickly.",
    ],
    upgradeMoves: [
      "Categorise mistakes (numbers, plurals, distractors) and drill each separately.",
      "Use dual-speed practice: slow playback to catch nuance, then back to 1.0 speed.",
      "Create 30-second audio summaries focusing on signal words and conclusions.",
    ],
  },
  {
    id: "reading",
    title: "Reading",
    targetBand: "Band 7.5",
    painPoints: [
      "Time overruns on Passage 3",
      "Struggling with inference questions",
      "Inconsistent scanning technique",
    ],
    weeklyHabits: [
      "Daily 15-minute skim-scan drills using Financial Times / National Geographic articles.",
      "Timed question sets (True/False/Not Given, Matching Headings) with error reflection.",
      "Paraphrase paragraphs aloud to cement academic vocabulary.",
    ],
    upgradeMoves: [
      "Use colour-coded annotation: facts, opinions, definitions, counterpoints.",
      "Set micro-deadlines per question type (e.g., 8 minutes for Matching Headings).",
      "Prepare synonym banks per topic to speed up keyword spotting.",
    ],
  },
];

export function SkillFocusGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Core Skills</p>
        <h2>Precision Plans for Each Paper</h2>
        <p>
          Attack your weakest areas first without neglecting strengths. Follow
          these weekly habits and upgrade moves to keep grammar and vocabulary
          improving alongside exam technique.
        </p>
      </div>

      <div className={styles.grid}>
        {skills.map((skill) => (
          <article key={skill.id} className={styles.card}>
            <header>
              <h3>{skill.title}</h3>
              <span>{skill.targetBand}</span>
            </header>

            <div className={styles.block}>
              <h4>Current pain points</h4>
              <ul>
                {skill.painPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h4>Weekly habits</h4>
              <ul>
                {skill.weeklyHabits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h4>Upgrade moves</h4>
              <ul>
                {skill.upgradeMoves.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

