'use client';

import { useMemo, useState } from "react";
import styles from "./speakingLab.module.css";

type CueCard = {
  topic: string;
  prompts: string[];
  languageGoals: string[];
};

const cueCards: CueCard[] = [
  {
    topic: "Describe a student you helped as a tutor",
    prompts: [
      "Who the student is and what subject you teach",
      "What challenges the student faced",
      "How you supported the student’s progress",
      "Explain how this experience shapes your own learning habits",
    ],
    languageGoals: [
      "Use past perfect + past simple to narrate progress.",
      "Include at least one complex sentence with ‘although/whereas’.",
      "Add a future-oriented statement using ‘will have + past participle’.",
    ],
  },
  {
    topic: "Talk about a technology that helps you study",
    prompts: [
      "What the technology is and how you discovered it",
      "Why it is useful for IELTS preparation",
      "A situation when it improved your productivity",
      "Explain how you would recommend it to another learner",
    ],
    languageGoals: [
      "Experiment with conditional forms (If I hadn’t used…, I wouldn’t…).",
      "Insert topic-specific vocabulary (interface, algorithm, analytics).",
      "Maintain intonation for emphasis on benefits versus drawbacks.",
    ],
  },
  {
    topic: "Describe an English-speaking environment you want to experience",
    prompts: [
      "Where it is and why you chose it",
      "What language opportunities exist there",
      "How you would prepare before travelling",
      "Explain how this environment supports your long-term career",
    ],
    languageGoals: [
      "Use future perfect and modal verbs to show planning.",
      "Include descriptive adjectives for atmosphere and culture.",
      "Close with a confident summary using intonation and stress.",
    ],
  },
];

const followUps = [
  "How important is pronunciation compared to vocabulary in the IELTS Speaking test?",
  "What strategies can help non-native speakers think in English while speaking?",
  "In what ways can technology replace traditional language classes?",
  "Should English language tests focus more on professional contexts than academic ones?",
  "How might studying abroad improve someone’s outlook on their home country?",
];

function getRandomIndex<T>(items: T[]) {
  return Math.floor(Math.random() * items.length);
}

export function SpeakingLab() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeFollowUp, setActiveFollowUp] = useState(
    followUps[getRandomIndex(followUps)],
  );

  const activeCard = useMemo(() => cueCards[activeCardIndex], [activeCardIndex]);

  const handleNextCard = () => {
    setActiveCardIndex((prev) => (prev + 1) % cueCards.length);
  };

  const handleNewFollowUp = () => {
    const next = followUps[getRandomIndex(followUps)];
    setActiveFollowUp(next);
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className={styles.kicker}>Speaking Lab</p>
        <h2>Confidence Builder for Part 2 & 3</h2>
        <p>
          Cycle through targeted cue cards and follow-up questions. Record
          yourself, analyse grammar and pronunciation using the language goals,
          then try again aiming for smoother delivery.
        </p>
      </div>

      <div className={styles.lab}>
        <article className={styles.cueCard}>
          <header>
            <span>Part 2 Cue Card</span>
            <button type="button" onClick={handleNextCard}>
              Next topic
            </button>
          </header>
          <h3>{activeCard.topic}</h3>
          <ul>
            {activeCard.prompts.map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
        </article>

        <article className={styles.languageTargets}>
          <h4>Language Goals</h4>
          <ul>
            {activeCard.languageGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>

          <div className={styles.followUp}>
            <div>
              <span>Part 3 Drill</span>
              <button type="button" onClick={handleNewFollowUp}>
                Shuffle question
              </button>
            </div>
            <p>{activeFollowUp}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

