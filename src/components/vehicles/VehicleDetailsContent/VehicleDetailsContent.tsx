import type { VehicleProduct } from "@/types/vehicle";
import { RatingStarsDisplay } from "@/components/vehicles/RatingStars/RatingStars";
import { VehiclePriceRow } from "@/components/vehicles/VehiclePriceRow/VehiclePriceRow";
import { VehicleTagList } from "@/components/vehicles/VehicleTagList/VehicleTagList";
import { filterTagsForDisplay } from "@/constants/vehicleTags";
import styles from "./VehicleDetailsContent.module.css";

type VehicleDetailsContentProps = {
  vehicle: VehicleProduct;
  averageRating: number;
};

export function VehicleDetailsContent({ vehicle, averageRating }: VehicleDetailsContentProps) {
  const {
    title,
    brand,
    description,
    images,
    thumbnail,
    price,
    discountPercentage,
    stock,
    tags,
    warrantyInformation,
    shippingInformation,
    availabilityStatus,
    returnPolicy,
    sku,
    dimensions,
  } = vehicle;

  const heroSrc = images[0] ?? thumbnail;
  const displayTags = filterTagsForDisplay(tags);

  return (
    <article className={styles.article}>
      <div className={styles.layout}>
        <figure className={styles.figure}>
          <img
            className={styles.heroImage}
            src={heroSrc}
            alt={title}
            width={960}
            height={640}
          />
        </figure>

        <div className={styles.content}>
          <p className={styles.brand}>{brand}</p>
          <h1 className={styles.title}>{title}</h1>

          <VehiclePriceRow price={price} discountPercentage={discountPercentage} variant="details" />

          <p className={styles.rating}>
            <RatingStarsDisplay
              value={averageRating}
              size="sm"
              fractional
              title={`${averageRating.toFixed(1)} / 5 average`}
              ariaLabel={`Average rating ${averageRating.toFixed(1)} out of 5 stars`}
            />
            <span className={styles.ratingValue}>{averageRating.toFixed(1)}</span>
            <span className={styles.ratingDot} aria-hidden>
              ·
            </span>
            <span>
              In stock: {stock}
              {availabilityStatus ? ` · ${availabilityStatus}` : ""}
            </span>
          </p>

          <p className={styles.description}>{description}</p>

          <VehicleTagList tags={displayTags} variant="details" />

          <dl className={styles.detailsList}>
            <div className={styles.detailsItem}>
              <dt className={styles.dt}>SKU</dt>
              <dd className={styles.dd}>{sku}</dd>
            </div>
            <div className={styles.detailsItem}>
              <dt className={styles.dt}>Dimensions (W×H×D)</dt>
              <dd className={styles.dd}>
                {dimensions.width} × {dimensions.height} × {dimensions.depth}
              </dd>
            </div>
            {warrantyInformation && (
              <div className={styles.detailsItem}>
                <dt className={styles.dt}>Warranty</dt>
                <dd className={styles.dd}>{warrantyInformation}</dd>
              </div>
            )}
            {shippingInformation && (
              <div className={styles.detailsItem}>
                <dt className={styles.dt}>Shipping</dt>
                <dd className={styles.dd}>{shippingInformation}</dd>
              </div>
            )}
            {returnPolicy && (
              <div className={styles.detailsItem}>
                <dt className={styles.dt}>Returns</dt>
                <dd className={styles.dd}>{returnPolicy}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </article>
  );
}
