import { useEffect, useState } from "react";
import { isPriceRangeInvalid } from "@/utils/priceFilterInput";
import styles from "./VehicleFilters.module.css";

const SEARCH_DEBOUNCE_MS = 300;

type VehicleFiltersProps = {
  search: string;
  onSearchChange: (next: string) => void;
  brand: string;
  onBrandChange: (next: string) => void;
  tag: string;
  onTagChange: (next: string) => void;
  tags: string[];
  priceMin: string;
  onPriceMinChange: (next: string) => void;
  priceMax: string;
  onPriceMaxChange: (next: string) => void;
  brands: string[];
};

export function VehicleFilters({
  search,
  onSearchChange,
  brand,
  onBrandChange,
  tag,
  onTagChange,
  tags,
  priceMin,
  onPriceMinChange,
  priceMax,
  onPriceMaxChange,
  brands,
}: VehicleFiltersProps) {
  const priceRangeInvalid = isPriceRangeInvalid(priceMin, priceMax);
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    if (localSearch === search) return;
    const id = window.setTimeout(() => {
      onSearchChange(localSearch);
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [localSearch, onSearchChange, search]);

  return (
    <div className={styles.bar}>
      <label className={styles.searchLabel}>
        <span className={styles.labelText}>Search</span>
        <input
          type="search"
          className={styles.search}
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="Search by model or description"
          aria-label="Search vehicles by model or description"
        />
      </label>

      <div className={styles.filters}>
        <label className={styles.filterLabel}>
          <span className={styles.labelText}>Brand</span>
          <select
            className={styles.select}
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
          >
            <option value="all">All brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.filterLabel}>
          <span className={styles.labelText}>Tag</span>
          <select className={styles.select} value={tag} onChange={(e) => onTagChange(e.target.value)}>
            <option value="all">All tags</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.priceRangeGroup}>
          <label className={styles.filterLabel}>
            <span className={styles.labelText}>Min price (USD)</span>
            <input
              type="number"
              className={`${styles.number} ${priceRangeInvalid ? styles.inputError : ""}`}
              value={priceMin}
              onChange={(e) => onPriceMinChange(e.target.value)}
              placeholder="0"
              min={0}
              step={10000}
              aria-invalid={priceRangeInvalid}
              aria-describedby={priceRangeInvalid ? "price-range-error" : undefined}
            />
          </label>

          <label className={styles.filterLabel}>
            <span className={styles.labelText}>Max price (USD)</span>
            <input
              type="number"
              className={`${styles.number} ${priceRangeInvalid ? styles.inputError : ""}`}
              value={priceMax}
              onChange={(e) => onPriceMaxChange(e.target.value)}
              placeholder="0"
              min={0}
              step={10000}
              aria-invalid={priceRangeInvalid}
              aria-describedby={priceRangeInvalid ? "price-range-error" : undefined}
            />
          </label>

          {priceRangeInvalid ? (
            <p id="price-range-error" className={styles.priceRangeErrorSlot} role="alert">
              Min cannot exceed max.
            </p>
          ) : (
            <p className={styles.priceRangeErrorSlot} aria-hidden="true">
              {"\u00A0"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
