import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageMeta } from "@/components/seo/PageMeta/PageMeta";
import { LoadingCar } from "@/components/ui/LoadingCar/LoadingCar";
import { VehicleFilters } from "@/components/vehicles/VehicleFilters/VehicleFilters";
import { VehicleList } from "@/components/vehicles/VehicleList/VehicleList";
import { VehicleNoResults } from "@/components/vehicles/VehicleNoResults/VehicleNoResults";
import { hasActiveVehicleFilters } from "@/constants/vehicleFilters";
import { useFilteredVehicles } from "@/hooks/useFilteredVehicles";
import { useVehicleFilters } from "@/hooks/useVehicleFilters";
import { filterTagsForDisplay } from "@/constants/vehicleTags";
import { getVehiclesByCategory, vehiclesCategoryQueryKey, vehiclesStaleTime } from "@/services/vehicleApi";
import type { VehicleProduct } from "@/types/vehicle";
import styles from "./HomePage.module.css";

const EMPTY_PRODUCTS: VehicleProduct[] = [];

export function HomePage() {
  const {
    search,
    setSearch,
    brand,
    setBrand,
    priceMin,
    setPriceMin,
    priceMax,
    setPriceMax,
    tag,
    setTag,
    clearFilters,
  } = useVehicleFilters();

  const { data, isLoading, isError } = useQuery({
    queryKey: vehiclesCategoryQueryKey,
    queryFn: getVehiclesByCategory,
    staleTime: vehiclesStaleTime,
  });

  const products = data?.products ?? EMPTY_PRODUCTS;

  const brands = useMemo(() => {
    const uniqueBrands = new Set(products.map((product) => product.brand));
    return Array.from(uniqueBrands).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const tags = useMemo(() => {
    const allTags = products.flatMap((p) => filterTagsForDisplay(p.tags));
    const uniqueTags = Array.from(
      new Set(allTags.map((t) => t.trim()).filter((t) => t !== "")),
    );
    return uniqueTags.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filterState = useMemo(
    () => ({ search, brand, priceMin, priceMax, tag }),
    [search, brand, priceMin, priceMax, tag],
  );
  const filtered = useFilteredVehicles(products, filterState);
  const hasActiveFilters = useMemo(() => hasActiveVehicleFilters(filterState), [filterState]);

  if (isError) {
    return (
      <section>
        <PageMeta
          title="Catalog — Car Showroom"
          description="Vehicle catalog: search, filters, and detail pages."
        />
        <p className={styles.error}>Failed to load the catalog. Please try again later.</p>
      </section>
    );
  }

  return (
    <section>
      <PageMeta
        title="Catalog — Car Showroom"
        description="Vehicle catalog: search, filters, and detail pages."
      />

      <h1 className={styles.title}>Virtual Car Showroom</h1>
      <p className={styles.subtitle}>Browse models and leave reviews on each vehicle page.</p>

      <VehicleFilters
        search={search}
        onSearchChange={setSearch}
        brand={brand}
        onBrandChange={setBrand}
        tag={tag}
        onTagChange={setTag}
        tags={tags}
        priceMin={priceMin}
        onPriceMinChange={setPriceMin}
        priceMax={priceMax}
        onPriceMaxChange={setPriceMax}
        brands={brands}
      />

      {isLoading ? (
        <LoadingCar label="Loading catalog" />
      ) : filtered.length === 0 ? (
        <VehicleNoResults hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters} />
      ) : (
        <VehicleList vehicles={filtered} />
      )}
    </section>
  );
}
