import { Link } from "react-router-dom";
import { VehiclePriceRow } from "@/components/vehicles/VehiclePriceRow/VehiclePriceRow";
import { VehicleTagList } from "@/components/vehicles/VehicleTagList/VehicleTagList";
import { filterTagsForDisplay } from "@/constants/vehicleTags";
import type { VehicleProduct } from "@/types/vehicle";
import styles from "./VehicleCard.module.css";

type VehicleCardProps = {
  vehicle: VehicleProduct;
};

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const { id, title, brand, thumbnail, price, discountPercentage, tags } = vehicle;
  const displayTags = filterTagsForDisplay(tags);

  return (
    <article className={styles.card}>
      <Link to={`/vehicles/${id}`} className={styles.imageLink} aria-label={`Details: ${title}`}>
        <img src={thumbnail} alt="" className={styles.image} width={400} height={300} />
      </Link>
      <div className={styles.body}>
        <p className={styles.meta}>{brand}</p>
        <h2 className={styles.titleWrap}>
          <Link to={`/vehicles/${id}`} className={styles.titleLink}>
            {title}
          </Link>
        </h2>
        <VehicleTagList tags={displayTags} variant="card" />
        <VehiclePriceRow price={price} discountPercentage={discountPercentage} variant="card" />
      </div>
    </article>
  );
}
