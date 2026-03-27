import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  VEHICLE_FILTER_DEFAULTS,
  VEHICLE_FILTER_KEYS,
  type VehicleFilterParamKey,
} from "@/constants/vehicleFilters";

export function useVehicleFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? VEHICLE_FILTER_DEFAULTS.search;
  const brand = searchParams.get("brand") ?? VEHICLE_FILTER_DEFAULTS.brand;
  const priceMin = searchParams.get("priceMin") ?? VEHICLE_FILTER_DEFAULTS.priceMin;
  const priceMax = searchParams.get("priceMax") ?? VEHICLE_FILTER_DEFAULTS.priceMax;
  const tag = searchParams.get("tag") ?? VEHICLE_FILTER_DEFAULTS.tag;

  const updateParam = useCallback(
    (key: VehicleFilterParamKey, value: string, defaultValue: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === defaultValue) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setSearch = useCallback(
    (next: string) => updateParam("search", next, VEHICLE_FILTER_DEFAULTS.search),
    [updateParam]
  );

  const setBrand = useCallback(
    (next: string) => updateParam("brand", next, VEHICLE_FILTER_DEFAULTS.brand),
    [updateParam]
  );

  const setPriceMin = useCallback(
    (next: string) => updateParam("priceMin", next, VEHICLE_FILTER_DEFAULTS.priceMin),
    [updateParam]
  );

  const setPriceMax = useCallback(
    (next: string) => updateParam("priceMax", next, VEHICLE_FILTER_DEFAULTS.priceMax),
    [updateParam]
  );

  const setTag = useCallback(
    (next: string) => updateParam("tag", next, VEHICLE_FILTER_DEFAULTS.tag),
    [updateParam]
  );

  const clearFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const key of VEHICLE_FILTER_KEYS) {
          next.delete(key);
        }
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  return {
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
  };
}
