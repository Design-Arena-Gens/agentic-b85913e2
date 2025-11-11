import styles from "./hero.module.css";

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.badge}>IELTS Mission Control</div>
      <h1>
        6-Month IELTS Masterplan for a Bangladeshi Tutor Aiming for European
        Universities
      </h1>
      <p>
        Built for a motivated student balancing tutoring work with ambitious
        study goals. Strengthen speaking confidence, sharpen writing, and reach
        the band score that keeps your European dream alive—no detours to
        generic jobs in the Middle East.
      </p>

      <div className={styles.profile}>
        <div>
          <h2>Profile Snapshot</h2>
          <ul>
            <li>Current level: Intermediate English, no previous IELTS attempt</li>
            <li>
              Academic track record: SSC & HSC GPA 5.0, strong study discipline
            </li>
            <li>Top weaknesses: speaking fluency, grammar accuracy, vocabulary</li>
          </ul>
        </div>
        <div className={styles.goalCard}>
          <span>Primary Goal</span>
          <h3>Band 7+ within 24 weeks</h3>
          <p>
            An achievable target with consistent practice, smart feedback loops,
            and weekly accountability.
          </p>
        </div>
      </div>
    </header>
  );
}

