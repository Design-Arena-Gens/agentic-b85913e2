import styles from "./page.module.css";
import { Hero } from "@/components/Hero";
import { PhaseTimeline } from "@/components/PhaseTimeline";
import { SkillFocusGrid } from "@/components/SkillFocusGrid";
import { GrammarVocabularyPlan } from "@/components/GrammarVocabularyPlan";
import { DailyRoutine } from "@/components/DailyRoutine";
import { SpeakingLab } from "@/components/SpeakingLab";
import { ResourceLibrary } from "@/components/ResourceLibrary";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      <PhaseTimeline />
      <SkillFocusGrid />
      <GrammarVocabularyPlan />
      <DailyRoutine />
      <SpeakingLab />
      <ResourceLibrary />
      <footer className={styles.footer}>
        <p>
          Stay committed, reflect every week, and protect your European dream.
          আপনি পারবেন!
        </p>
      </footer>
    </main>
  );
}
