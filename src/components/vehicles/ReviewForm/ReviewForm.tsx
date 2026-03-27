import { REVIEW_COMMENT_MAX, REVIEW_NAME_MAX } from "@/constants/reviewForm";
import { Button } from "@/components/ui/Button/Button";
import { RatingStarsInput } from "@/components/vehicles/RatingStars/RatingStars";
import { useReviewForm } from "./useReviewForm";
import styles from "./ReviewForm.module.css";
import type { ReviewFormPayload } from "./validateReview";

type ReviewFormProps = {
  onSubmit: (payload: ReviewFormPayload) => void | Promise<void>;
};

export function ReviewForm({ onSubmit }: ReviewFormProps) {
  const {
    reviewerName,
    comment,
    rating,
    errors,
    isSubmitting,
    successMessage,
    handleSubmit,
    handleReviewerNameChange,
    handleRatingChange,
    handleCommentChange,
  } = useReviewForm({ onSubmit });

  return (
    <section aria-labelledby="review-form-heading">
      <h2 id="review-form-heading" className={styles.sectionTitle}>
        Add review
      </h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="review-name" className={styles.label}>
            Name or nickname
          </label>
          <input
            id="review-name"
            className={`${styles.input} ${errors.reviewerName ? styles.inputError : ""}`}
            value={reviewerName}
            onChange={(e) => handleReviewerNameChange(e.target.value)}
            maxLength={REVIEW_NAME_MAX}
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.reviewerName)}
            aria-describedby="review-name-hint review-name-error"
          />
          <p id="review-name-hint" className={styles.hint}>
            Required, up to {REVIEW_NAME_MAX} characters.
          </p>
          <p id="review-name-error" className={styles.errorSlot} role={errors.reviewerName ? "alert" : undefined}>
            {errors.reviewerName ?? "\u00A0"}
          </p>
        </div>

        <div
          className={styles.field}
          role="radiogroup"
          aria-labelledby="review-rating-legend"
          aria-invalid={Boolean(errors.rating)}
          aria-describedby="review-rating-error"
        >
          <div id="review-rating-legend" className={styles.label}>
            Rating
          </div>
          <RatingStarsInput
            name="review-rating"
            idPrefix="review-rating"
            value={rating}
            onChange={handleRatingChange}
            disabled={isSubmitting}
            showCaptions
            className={styles.ratingInput}
          />
          <p id="review-rating-error" className={styles.errorSlot} role={errors.rating ? "alert" : undefined}>
            {errors.rating ?? "\u00A0"}
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="review-comment" className={styles.label}>
            Comment
          </label>
          <textarea
            id="review-comment"
            className={`${styles.textarea} ${errors.comment ? styles.inputError : ""}`}
            value={comment}
            onChange={(e) => handleCommentChange(e.target.value)}
            maxLength={REVIEW_COMMENT_MAX}
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.comment)}
            aria-describedby="review-comment-hint review-comment-error"
          />
          <div className={styles.hintRow}>
            <p id="review-comment-hint" className={styles.hint}>
              Required, up to {REVIEW_COMMENT_MAX} characters.
            </p>
            <p className={styles.counter} aria-live="polite">
              {comment.length}/{REVIEW_COMMENT_MAX}
            </p>
          </div>
          <p id="review-comment-error" className={styles.errorSlot} role={errors.comment ? "alert" : undefined}>
            {errors.comment ?? "\u00A0"}
          </p>
        </div>

        <div className={styles.actions}>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit review"}
          </Button>
        </div>
        <p className={styles.successSlot} role={successMessage ? "status" : undefined} aria-live="polite">
          {successMessage || "\u00A0"}
        </p>
      </form>
    </section>
  );
}
