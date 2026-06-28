import styles from './OperatorRail.module.css';

const LEVELS = [
  { level: 1, title: 'Junior Engineer' },
  { level: 2, title: 'Engineer' },
  { level: 3, title: 'Senior Engineer' },
  { level: 4, title: 'Staff Engineer' },
  { level: 5, title: 'Principal Engineer' },
];

interface OperatorRailProps {
  currentLevel?: number;
  xp?: number;
  xpMax?: number;
  solved?: number;
  forensicsRead?: number;
  open?: number;
}

export function OperatorRail({
  currentLevel = 1,
  xp = 0,
  xpMax = 100,
  solved = 0,
  forensicsRead = 0,
  open = 6,
}: OperatorRailProps) {
  const currentLevelData = LEVELS.find((l) => l.level === currentLevel) || LEVELS[0];

  return (
    <aside className={styles.rail}>
      <div className={styles.panel}>
        <div className={styles.opHead}>
          <div className={styles.lvlBadge}>
            <small>LVL</small>
            {currentLevel}
          </div>
          <div>
            <div className={styles.opName}>Welcome, May</div>
            <div className={styles.opRank}>{currentLevelData.title.toUpperCase()}</div>
          </div>
        </div>
        <div className={styles.xpLabel}>
          <span>XP</span>
          <span>
            {xp} / {xpMax}
          </span>
        </div>
        <div className={styles.xpTrack}>
          <div className={styles.xpFill} style={{ width: `${Math.max(6, (xp / xpMax) * 100)}%` }} />
        </div>
        <div className={styles.xpNote}>
          Solve your first issue to reach{' '}
          <b>{LEVELS.find((l) => l.level === currentLevel + 1)?.title || 'the next level'} (L{currentLevel + 1})</b>.
        </div>
      </div>

      <div className={styles.panel}>
        <p className={styles.label}>Engineering levels</p>
        <ul className={styles.ladder}>
          {LEVELS.map((l) => (
            <li key={l.level} className={l.level === currentLevel ? styles.now : undefined}>
              <span className={styles.lv}>L{l.level}</span>
              <span className={styles.pip} />
              {l.title}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.panel}>
        <p className={styles.label}>This shift</p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.n}>{solved}</div>
            <div className={styles.l}>solved</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.n}>{forensicsRead}</div>
            <div className={styles.l}>forensics read</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.n}>{open}</div>
            <div className={styles.l}>open</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
