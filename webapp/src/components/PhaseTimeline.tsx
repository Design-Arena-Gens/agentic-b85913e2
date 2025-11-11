'use client';

import { useState } from "react";
import styles from "./phaseTimeline.module.css";

type Phase = {
  id: string;
  title: string;
  timeframe: string;
  theme: string;
  focusAreas: string[];
  weeklyBreakdown: {
    weekRange: string;
    goal: string;
    tasks: string[];
  }[];
  milestone: string;
};

const phases: Phase[] = [
  {
    id: "foundation",
    title: "Foundation & Confidence",
    timeframe: "Weeks 1-8",
    theme:
      "Rebuild grammar accuracy, expand vocabulary, and push daily speaking exposure so you feel comfortable thinking in English.",
    focusAreas: [
      "Grammar reboot: tense timelines, articles, prepositions, and subject-verb agreement labs.",
      "Speaking habit loop: 20-minute daily voice diary, mimicry drills, and pronunciation shadowing.",
      "Writing fundamentals: sentence structures, paragraph cohesion, and Task 2 opinion essays.",
    ],
    weeklyBreakdown: [
      {
        weekRange: "Weeks 1-2",
        goal: "Diagnostics + grammar reset",
        tasks: [
          "Attempt an IELTS-style placement test to capture your baseline.",
          "Create an error log for grammar slips spotted in writing/speaking.",
          "Review tenses with short transformation drills using Raymond Murphy’s English Grammar in Use.",
        ],
      },
      {
        weekRange: "Weeks 3-4",
        goal: "Speaking confidence warm-up",
        tasks: [
          "Record daily 2-minute voice notes on familiar topics; transcribe and correct with AI feedback (e.g., ELSA Speak).",
          "Shadow IELTS Speaking band 9 answers focusing on stress and intonation.",
          "Write two Task 1 summaries per week, emphasising clear comparisons and grammar accuracy.",
        ],
      },
      {
        weekRange: "Weeks 5-6",
        goal: "Writing structure mastery",
        tasks: [
          "Map common Task 2 question types and build template outlines.",
          "Practice cohesive devices and complex sentence frames (because, whereas, although, provided that).",
          "Start weekly 1:1 speaking sessions with a conversation partner or tutor focusing on Part 2 cue cards.",
        ],
      },
      {
        weekRange: "Weeks 7-8",
        goal: "Listening & note-taking foundations",
        tasks: [
          "Follow BBC 6 Minute English episodes; pause-evaluate vocabulary and summarise key ideas.",
          "Introduce Cornell note-taking during practice recordings; review notes to spot missing details.",
          "Complete Cambridge IELTS 16 Listening Test 1 under timed conditions; diagnose error patterns.",
        ],
      },
    ],
    milestone:
      "Milestone: short mock test (Listening + Reading) to confirm improvements and update your error log.",
  },
  {
    id: "skill-integration",
    title: "Skill Integration & Speed",
    timeframe: "Weeks 9-16",
    theme:
      "Blend all four skills under exam timing, improve coherence, and push vocabulary for academic topics.",
    focusAreas: [
      "Speaking: fluency ladder (answer → extend → personalise → conclude).",
      "Writing: task response depth, data commentary, and high-value lexical resource.",
      "Listening & Reading: timing strategies, keyword prediction, and paraphrasing recognition.",
    ],
    weeklyBreakdown: [
      {
        weekRange: "Weeks 9-10",
        goal: "Time management rehearsal",
        tasks: [
          "Alternate timed Reading passages (20 min each) with targeted review of inaccurate questions.",
          "Practice Speaking Parts 2 & 3 with a 1-minute planning framework (topic, reasons, example, future).",
          "Produce weekly Task 2 essays; rewrite introductions with stronger thesis statements.",
        ],
      },
      {
        weekRange: "Weeks 11-12",
        goal: "Vocabulary & paraphrasing acceleration",
        tasks: [
          "Build an academic word bank segmented by topic (education, environment, technology, culture).",
          "Use Lexical Resource drills: replace simple words with band 7+ alternatives, test with flashcards.",
          "Complete Listening Sections 3 & 4 practice sessions focusing on paraphrase recognition.",
        ],
      },
      {
        weekRange: "Weeks 13-14",
        goal: "Complex grammar in use",
        tasks: [
          "Transform simple sentences into complex forms (relative clauses, conditionals, passive voice).",
          "Deliver weekly live speaking mock tests; focus feedback on grammatical range and fluency.",
          "Review essay body paragraphs with a cohesion checklist (topic sentence → explanation → example → mini conclusion).",
        ],
      },
      {
        weekRange: "Weeks 15-16",
        goal: "Integrated mock cycles",
        tasks: [
          "Run two mini mock tests (Listening + Reading + Speaking) each week with reflection forms.",
          "Analyse mistakes by category (vocabulary gap, misheard detail, inference, grammar slip).",
          "Simulate Task 1 + Task 2 back-to-back; enforce 20 + 40 minute timing without pausing.",
        ],
      },
    ],
    milestone:
      "Milestone: Full official Cambridge mock under exam conditions; target incremental band improvement.",
  },
  {
    id: "exam-power",
    title: "Exam Power Phase",
    timeframe: "Weeks 17-24",
    theme:
      "Polish high-level strategies, stress management, and ensure peak performance before the real test.",
    focusAreas: [
      "Speaking: spontaneity drills, idiomatic expression bank, and pronunciation refinement.",
      "Writing: feedback loops with marking criteria, band 8 model analysis, and error-free rewrites.",
      "Listening & Reading: endurance, prediction accuracy, and trap-question avoidance.",
    ],
    weeklyBreakdown: [
      {
        weekRange: "Weeks 17-18",
        goal: "High-band modelling",
        tasks: [
          "Deconstruct band 8+ sample essays; highlight lexical phrases and cohesive devices.",
          "Record speaking responses, compare with examiner feedback videos, and mimic delivery.",
          "Complete Listening Tests 5 & 6 focusing on Section 4; build mind maps while listening.",
        ],
      },
      {
        weekRange: "Weeks 19-20",
        goal: "Adaptive problem-solving",
        tasks: [
          "Run error-type drills (e.g., True/False/Not Given sets) until accuracy hits 90%.",
          "Write essays with a 10-minute planning cap; check that each paragraph answers the question fully.",
          "Practice fast paraphrasing: convert article paragraphs into your own words within 60 seconds.",
        ],
      },
      {
        weekRange: "Weeks 21-22",
        goal: "Simulation + recovery",
        tasks: [
          "Take two full mock tests each week, including Speaking with a partner/examiner.",
          "Post-mock recovery: review, set micro-goals, and drill weak question types within 24 hours.",
          "Start light exam-day routine (sleep, nutrition, stretching) to build consistency.",
        ],
      },
      {
        weekRange: "Weeks 23-24",
        goal: "Taper & confidence lock-in",
        tasks: [
          "Final speaking polish: deliver answers standing up, emphasising intonation and clarity.",
          "Curate go-to vocabulary lists with synonyms + sample sentences for quick revision.",
          "Reduce workload 3-4 days before the exam; focus on reviewing error logs and positive visualisation.",
        ],
      },
    ],
    milestone:
      "Milestone: Book official IELTS date, run final full mock one week prior, and prepare exam-day checklist.",
  },
];

export function PhaseTimeline() {
  const [activePhase, setActivePhase] = useState<Phase>(phases[0]);

  return (
    <section className={styles.timelineSection}>
      <div className={styles.header}>
        <p className={styles.kicker}>6-Month Journey</p>
        <h2>Strategic IELTS Roadmap</h2>
        <p className={styles.description}>
          Follow three focused phases that match your current English level and
          the band score you need for European universities. Review the weekly
          targets, stay disciplined, and update your error log after every mock.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.phaseList}>
          {phases.map((phase) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                className={isActive ? styles.phaseButtonActive : styles.phaseButton}
                onClick={() => setActivePhase(phase)}
              >
                <span className={styles.phaseTime}>{phase.timeframe}</span>
                <span className={styles.phaseTitle}>{phase.title}</span>
                <span className={styles.phaseTheme}>{phase.theme}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.phaseDetail}>
          <h3>{activePhase.title}</h3>
          <p className={styles.detailTheme}>{activePhase.theme}</p>
          <div className={styles.detailBlock}>
            <h4>Core focus</h4>
            <ul>
              {activePhase.focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.detailBlock}>
            <h4>Weekly plan</h4>
            <div className={styles.weekGrid}>
              {activePhase.weeklyBreakdown.map((week) => (
                <div key={week.weekRange} className={styles.weekCard}>
                  <span className={styles.weekRange}>{week.weekRange}</span>
                  <p className={styles.weekGoal}>{week.goal}</p>
                  <ul>
                    {week.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.milestoneBar}>
            <span>Milestone</span>
            <p>{activePhase.milestone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

