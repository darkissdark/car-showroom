import { useMemo } from "react";
import { VEHICLE_FILTER_DEFAULTS, type VehicleFiltersState } from "@/constants/vehicleFilters";
import type { VehicleProduct } from "@/types/vehicle";
import { effectivePrice } from "@/utils/formatPrice";
import { isPriceRangeInvalid, parsePriceInput } from "@/utils/priceFilterInput";

export function useFilteredVehicles(products: VehicleProduct[], filters: VehicleFiltersState): VehicleProduct[] {
  return useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const brand = filters.brand;
    const minPrice = parsePriceInput(filters.priceMin);
    const maxPrice = parsePriceInput(filters.priceMax);
    const skipPriceBounds = isPriceRangeInvalid(filters.priceMin, filters.priceMax);
    const tagRaw = filters.tag.trim();
    const tagQuery =
      tagRaw !== "" && tagRaw !== VEHICLE_FILTER_DEFAULTS.tag ? tagRaw.toLowerCase() : null;

    return products.filter((p) => {
      if (brand !== VEHICLE_FILTER_DEFAULTS.brand && p.brand !== brand) {
        return false;
      }

      const eff = effectivePrice(p.price, p.discountPercentage);

      if (!skipPriceBounds) {
        if (minPrice !== null && eff < minPrice) {
          return false;
        }

        if (maxPrice !== null && eff > maxPrice) {
          return false;
        }
      }

      if (q) {
        const hay = `${p.title} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) {
          return false;
        }
      }

      if (tagQuery) {
        const hasTag = p.tags.some((t) => t.trim().toLowerCase() === tagQuery);
        if (!hasTag) {
          return false;
        }
      }

      return true;
    });
  }, [products, filters.brand, filters.priceMin, filters.priceMax, filters.search, filters.tag]);
}
