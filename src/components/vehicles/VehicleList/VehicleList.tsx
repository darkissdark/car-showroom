import type { VehicleProduct } from "@/types/vehicle";
import { VehicleCard } from "../VehicleCard/VehicleCard";
import styles from "./VehicleList.module.css";

type VehicleListProps = {
  vehicles: VehicleProduct[];
};

export function VehicleList({ vehicles }: VehicleListProps) {
  if (vehicles.length === 0) {
    return <p className={styles.empty}>No vehicles match your criteria. Try changing filters.</p>;
  }

  return (
    <ul className={styles.grid}>
      {vehicles.map((v) => (
        <li key={v.id}>
          <VehicleCard vehicle={v} />
        </li>
      ))}
    </ul>
  );
}
