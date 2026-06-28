import styles from './TopBar.module.css';

interface TopBarProps {
  crumb?: string;
}

export function TopBar({ crumb }: TopBarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>
        <span className={styles.mark} />
        Hud
      </div>
      {crumb ? (
        <span className={styles.crumb} dangerouslySetInnerHTML={{ __html: crumb }} />
      ) : (
        <span className={styles.live}>
          <span className={styles.pulse} />
          Demo environment · live forensics
        </span>
      )}
      <span className={styles.spacer} />
      <div className={styles.opChip}>
        <span className={styles.ava}>M</span>
        may@hud.io
      </div>
      {!crumb && (
        <a className={styles.skip} href="#">
          Skip — connect my real service →
        </a>
      )}
    </header>
  );
}
