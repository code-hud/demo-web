import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { OperatorRail } from '../components/OperatorRail';
import { QuestCard } from '../components/QuestCard';
import { QUESTS, type Quest, type Stack } from '../data/quests';
import styles from './QuestBoard.module.css';

type Filter = 'all' | Stack;

const FILTERS: { key: Filter; label: string; count: number }[] = [
  { key: 'all', label: 'All quests', count: QUESTS.length },
  { key: 'node', label: 'Node.js', count: QUESTS.filter((q) => q.stack === 'node').length },
  { key: 'python', label: 'Python', count: QUESTS.filter((q) => q.stack === 'python').length },
];

export function QuestBoard() {
  const [filter, setFilter] = useState<Filter>('all');
  const navigate = useNavigate();

  const filtered = filter === 'all' ? QUESTS : QUESTS.filter((q) => q.stack === filter);

  function handleQuestClick(quest: Quest) {
    if (quest.id === 'checkout-meltdown') {
      navigate('/quest/checkout-meltdown');
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <TopBar />

        <div className={styles.layout}>
          <OperatorRail />

          <main className={styles.board}>
            <p className={styles.eyebrow}>Your shift starts now</p>
            <h1 className={styles.heading}>Pick an issue to investigate</h1>
            <p className={styles.lede}>
              Each quest is a <b>real production issue</b> captured in a live demo backend — with the
              actual inputs and state at the moment it broke. Read the forensic, find the root cause,
              and <b>fix it with your own coding agent</b>. No setup required.
            </p>

            <div className={styles.filters} role="group" aria-label="Filter quests by stack">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  className={styles.fbtn}
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label} <span className={styles.c}>{f.count}</span>
                </button>
              ))}
            </div>

            <div className={styles.grid}>
              {filtered.map((quest, i) => (
                <QuestCard key={quest.id} quest={quest} index={i} onClick={handleQuestClick} />
              ))}
              {filtered.length === 0 && (
                <p className={styles.empty}>No quests for that stack.</p>
              )}
            </div>

            <p className={styles.footnote}>
              All issues are real captures replayed in an isolated demo backend — nothing here touches
              a live system. Prefer your own code?{' '}
              <a href="#">Connect a service →</a>
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}
