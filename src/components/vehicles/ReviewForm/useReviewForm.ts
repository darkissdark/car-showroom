import { type FormEvent, useState } from "react";
import { validateReview, type ReviewFormErrors, type ReviewFormPayload } from "./validateReview";

type UseReviewFormOptions = {
  onSubmit: (payload: ReviewFormPayload) => void | Promise<void>;
};

export function useReviewForm({ onSubmit }: UseReviewFormOptions) {
  const [reviewerName, setReviewerName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("");
  const [errors, setErrors] = useState<ReviewFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const clearError = (key: keyof ReviewFormErrors) => {
    setErrors((prev) => {
      if (!prev[key]) {
        return prev;
      }
      return { ...prev, [key]: undefined };
    });
  };

  const clearSuccess = () => {
    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const scrollToReviews = () => {
    const reviewsHeading = document.getElementById("reviews-heading");
    if (reviewsHeading) {
      reviewsHeading.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReviewerNameChange = (next: string) => {
    setReviewerName(next);
    clearError("reviewerName");
    clearSuccess();
  };

  const handleRatingChange = (next: string) => {
    setRating(next);
    clearError("rating");
    clearSuccess();
  };

  const handleCommentChange = (next: string) => {
    setComment(next);
    clearError("comment");
    clearSuccess();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }

    const { errors: nextErrors, payload } = validateReview({ reviewerName, comment, rating });
    setErrors(nextErrors);
    if (!payload) {
      return;
    }

    try {
      setIsSubmitting(true);
      clearSuccess();
      await new Promise((resolve) => setTimeout(resolve, 700));
      await onSubmit(payload);
      setReviewerName("");
      setComment("");
      setRating("");
      setErrors({});
      setSuccessMessage("Review added successfully.");
      requestAnimationFrame(scrollToReviews);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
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
  };
}
