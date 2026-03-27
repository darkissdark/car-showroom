import { REVIEW_COMMENT_MAX, REVIEW_NAME_MAX } from "@/constants/reviewForm";

export type ReviewFormPayload = {
  reviewerName: string;
  comment: string;
  rating: number;
};

export type ReviewFormValues = {
  reviewerName: string;
  comment: string;
  rating: string;
};

export type ReviewFormErrors = {
  reviewerName?: string;
  comment?: string;
  rating?: string;
};

export function validateReview(values: ReviewFormValues): {
  errors: ReviewFormErrors;
  payload?: ReviewFormPayload;
} {
  const errors: ReviewFormErrors = {};
  const reviewerName = values.reviewerName.trim();
  const comment = values.comment.trim();
  const ratingNumber = Number(values.rating);

  if (!reviewerName) {
    errors.reviewerName = "Enter a name or nickname.";
  } else if (reviewerName.length > REVIEW_NAME_MAX) {
    errors.reviewerName = `Maximum ${REVIEW_NAME_MAX} characters.`;
  }

  if (!comment) {
    errors.comment = "Enter a comment.";
  } else if (comment.length > REVIEW_COMMENT_MAX) {
    errors.comment = `Maximum ${REVIEW_COMMENT_MAX} characters.`;
  }

  if (!Number.isInteger(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
    errors.rating = "Choose a rating from 1 to 5.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors: {},
    payload: { reviewerName, comment, rating: ratingNumber },
  };
}
