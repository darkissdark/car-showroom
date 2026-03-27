import styles from "./LoadingCar.module.css";

type LoadingCarProps = {
  label?: string;
};

export function LoadingCar({ label = "Loading" }: LoadingCarProps) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite" aria-label={label}>
      <div className={styles.scene} aria-hidden>
        <svg className={styles.car} viewBox="0 0 120 56" fill="none">
          <rect x="20" y="22" width="56" height="16" rx="6" className={styles.body} />
          <path d="M35 22L45 14H63C66 14 69 16 70 19L72 22H35Z" className={styles.top} />
          <rect x="47" y="17" width="14" height="5" rx="2" className={styles.window} />
          <circle cx="38" cy="42" r="7" className={styles.tire} />
          <circle cx="38" cy="42" r="3" className={styles.rim} />
          <circle cx="67" cy="42" r="7" className={styles.tire} />
          <circle cx="67" cy="42" r="3" className={styles.rim} />
          <rect x="76" y="26" width="4" height="3" rx="1" className={styles.light} />
        </svg>
        <span className={styles.road} />
      </div>
      <p className={styles.label}>{label}...</p>
    </div>
  );
}
