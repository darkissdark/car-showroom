import clsx from "clsx";
import { effectivePrice, formatPrice } from "@/utils/formatPrice";
import styles from "./VehiclePriceRow.module.css";

type VehiclePriceRowProps = {
  price: number;
  discountPercentage: number;
  variant: "card" | "details";
};

export function VehiclePriceRow({ price, discountPercentage, variant }: VehiclePriceRowProps) {
  const finalPrice = effectivePrice(price, discountPercentage);
  const hasDiscount = discountPercentage > 0;

  return (
    <p className={clsx(styles.row, variant === "card" ? styles.rowCard : styles.rowDetails)}>
      <span className={variant === "card" ? styles.priceCard : styles.priceDetails}>
        {formatPrice(finalPrice)}
      </span>
      {hasDiscount && (
        <>
          <span className={variant === "card" ? styles.oldPriceCard : styles.oldPriceDetails}>
            {formatPrice(price)}
          </span>
          <span className={variant === "card" ? styles.discountCard : styles.discountDetails}>
            −{Math.round(discountPercentage)}%
          </span>
        </>
      )}
    </p>
  );
}
