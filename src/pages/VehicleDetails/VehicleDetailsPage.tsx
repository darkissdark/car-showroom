import { useMemo } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { PageMeta } from "@/components/seo/PageMeta/PageMeta";
import { BackButton } from "@/components/ui/BackButton/BackButton";
import { LoadingCar } from "@/components/ui/LoadingCar/LoadingCar";
import { ReviewForm } from "@/components/vehicles/ReviewForm/ReviewForm";
import { ReviewList } from "@/components/vehicles/ReviewList/ReviewList";
import { VehicleDetailsContent } from "@/components/vehicles/VehicleDetailsContent/VehicleDetailsContent";
import { useVehicleLocalReviews } from "@/hooks/useVehicleLocalReviews";
import { getVehicleById, vehicleByIdQueryKey, vehiclesStaleTime } from "@/services/vehicleApi";
import { mergeReviews } from "@/utils/mergeReviews";
import styles from "./VehicleDetailsPage.module.css";

type VehicleDetailsLoadedProps = {
  vehicleId: number;
};

function VehicleDetailsLoaded({ vehicleId }: VehicleDetailsLoadedProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: vehicleByIdQueryKey(vehicleId),
    queryFn: () => getVehicleById(vehicleId),
    staleTime: vehiclesStaleTime,
  });

  const { localReviews, addReview } = useVehicleLocalReviews(vehicleId);
  const merged = useMemo(() => (data ? mergeReviews(data.reviews, localReviews) : []), [data, localReviews]);
  const averageRating = useMemo(
    () => (merged.length > 0 ? merged.reduce((sum, review) => sum + review.rating, 0) / merged.length : 0),
    [merged]
  );

  return (
    <section>
      <PageMeta
        title={data ? `${data.title} — Car Showroom` : "Vehicle — Car Showroom"}
        description={data?.description ?? "Vehicle details and visitor reviews."}
        ogType={data ? "article" : undefined}
        imageUrl={data?.thumbnail}
        imageAlt={data?.title}
        twitterCard={data ? "summary_large_image" : undefined}
      />

      <nav>
        <BackButton fallbackTo="/">
          Back to catalog
        </BackButton>
      </nav>

      {isError ? (
        <p className={styles.error} role="alert">
          Vehicle not found or a loading error occurred.
        </p>
      ) : isLoading || !data ? (
        <LoadingCar label="Loading vehicle" />
      ) : (
        <>
          <VehicleDetailsContent vehicle={data} averageRating={averageRating} />
          <ReviewList reviews={merged} />
          <ReviewForm onSubmit={addReview} />
        </>
      )}
    </section>
  );
}

export function VehicleDetailsPage() {
  const { vehicleId } = useParams<{ vehicleId: string }>();
  const parsedId = vehicleId ? Number(vehicleId) : NaN;
  const isValidId = Number.isInteger(parsedId) && parsedId > 0;

  if (!isValidId) {
    return <Navigate to="/404" replace />;
  }

  return <VehicleDetailsLoaded key={parsedId} vehicleId={parsedId} />;
}
