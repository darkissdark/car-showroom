import type { MergedReview } from "@/utils/mergeReviews";
import { RatingStarsDisplay } from "@/components/vehicles/RatingStars/RatingStars";
import styles from "./ReviewList.module.css";

type ReviewListProps = {
  reviews: MergedReview[];
};

function formatReviewDate(iso: string) {
  const d = new Date(iso);
  return {
    date: d.toLocaleDateString("en-US"),
    time: d.toLocaleTimeString("en-US"),
  };
}

export function ReviewList({ reviews }: ReviewListProps) {
  return (
    <section aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className={styles.sectionTitle}>
        Reviews
      </h2>
      {reviews.length === 0 ? (
        <p className={styles.empty}>No reviews yet. Be the first.</p>
      ) : (
        <ul className={styles.list}>
          {reviews.map((r, index) => {
            const { date: dateLabel, time: timeLabel } = formatReviewDate(r.date);
            return (
            <li
              key={
                r.source === "local" && r.localId
                  ? `local-${r.localId}`
                  : `api-${index}-${r.date}-${r.reviewerName}`
              }
            >
              <article className={styles.item}>
                <div className={styles.header}>
                  <h3 className={styles.name}>{r.reviewerName}</h3>
                </div>
                <p className={styles.meta}>
                  <RatingStarsDisplay value={r.rating} size="sm" />
                  <time dateTime={r.date} className={styles.datetime}>
                    <span className={styles.datetimePart}>
                      <svg className={styles.metaIcon} aria-hidden="true" focusable="false">
                        <use href="/icons.svg#calendar-icon" />
                      </svg>
                      {dateLabel}
                    </span>
                    <span className={styles.datetimePart}>
                      <svg className={styles.metaIcon} aria-hidden="true" focusable="false">
                        <use href="/icons.svg#clock-icon" />
                      </svg>
                      {timeLabel}
                    </span>
                  </time>
                </p>
                <p className={styles.comment}>{r.comment}</p>
              </article>
            </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
