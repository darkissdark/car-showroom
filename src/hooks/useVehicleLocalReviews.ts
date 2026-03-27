import { useCallback, useState } from "react";
import { appendStoredReview, readStoredForVehicle, type StoredReview } from "@/utils/vehicleReviewsStorage";

export function useVehicleLocalReviews(vehicleId: number) {
  const [localReviews, setLocalReviews] = useState<StoredReview[]>(() =>
    readStoredForVehicle(vehicleId)
  );

  const addReview = useCallback(
    (payload: { reviewerName: string; comment: string; rating: number }) => {
      const review: StoredReview = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        ...payload,
      };
      appendStoredReview(vehicleId, review);
      setLocalReviews((prev) => [...prev, review]);
    },
    [vehicleId]
  );

  return { localReviews, addReview };
}
