import { Button } from "@/components/ui/Button/Button";
import styles from "./VehicleNoResults.module.css";

type VehicleNoResultsProps = {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

export function VehicleNoResults({ hasActiveFilters, onClearFilters }: VehicleNoResultsProps) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.text}>No vehicles found matching your criteria.</p>
      <Button type="button" variant="secondary" onClick={onClearFilters} disabled={!hasActiveFilters}>
        Clear filters
      </Button>
    </div>
  );
}
