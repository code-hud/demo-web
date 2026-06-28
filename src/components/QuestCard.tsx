import React from 'react';
import type { Quest, Severity } from '../data/quests';
import styles from './QuestCard.module.css';

const SEV_COLORS: Record<Severity, string> = {
  critical: 'var(--crit)',
  high: 'var(--high)',
  medium: 'var(--med)',
};

function formatDescription(desc: string): React.ReactElement {
  // Convert markdown-like formatting to HTML
  const parts = desc.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={i}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <b key={i}>{part.slice(2, -2)}</b>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

interface QuestCardProps {
  quest: Quest;
  index: number;
  onClick: (quest: Quest) => void;
}

export function QuestCard({ quest, index, onClick }: QuestCardProps) {
  const sevColor = SEV_COLORS[quest.severity];

  return (
    <article
      className={`${styles.quest} ${quest.featured ? styles.feat : ''}`}
      style={{ '--sev': sevColor, animationDelay: `${0.02 + index * 0.06}s` } as React.CSSProperties}
      tabIndex={0}
      onClick={() => onClick(quest)}
      onKeyDown={(e) => e.key === 'Enter' && onClick(quest)}
    >
      {quest.featured && <div className={styles.banner}>▸ START HERE</div>}
      <div className={styles.sevStripe} />

      <div className={styles.qTop}>
        <span className={styles.stack}>
          <span className={styles.sd} style={{ background: quest.stackColor }} />
          {quest.stackLabel}
        </span>
        <span className={styles.grow} />
        <span className={styles.sevChip}>{quest.severity}</span>
      </div>

      <div className={styles.qType}>
        <span className={styles.td} />
        {quest.issueType}
      </div>

      <h3 className={styles.qName}>{quest.name}</h3>
      <p className={styles.qDesc}>{formatDescription(quest.description)}</p>

      <div className={styles.tasks}>
        {quest.tasks.map((t) => (
          <span key={t.label} className={`${styles.task} ${t.agent ? styles.agent : ''}`}>
            {t.label}
          </span>
        ))}
      </div>

      <div className={styles.qFoot}>
        <span className={styles.meta}>
          <span className={styles.diff}>
            {[1, 2, 3].map((d) => (
              <i key={d} className={d <= quest.difficulty ? styles.on : undefined} />
            ))}
          </span>
        </span>
        <span className={styles.meta}>{quest.time}</span>
        <span className={styles.meta}>
          <span className={styles.xpBadge}>+{quest.xp} XP</span>
        </span>
        <span className={styles.grow} />
        <span className={quest.featured ? styles.beginSpecial : styles.begin}>Begin →</span>
      </div>
    </article>
  );
}
