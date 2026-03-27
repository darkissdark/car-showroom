export const VEHICLE_FILTER_KEYS = ["search", "brand", "priceMin", "priceMax", "tag"] as const;

export type VehicleFilterParamKey = (typeof VEHICLE_FILTER_KEYS)[number];

export type VehicleFiltersState = {
  [K in VehicleFilterParamKey]: string;
};

export const VEHICLE_FILTER_DEFAULTS: VehicleFiltersState = {
  search: "",
  brand: "all",
  priceMin: "",
  priceMax: "",
  tag: "all",
};

export function hasActiveVehicleFilters(state: VehicleFiltersState): boolean {
  const d = VEHICLE_FILTER_DEFAULTS;
  return (
    state.search.trim() !== d.search ||
    state.brand !== d.brand ||
    state.priceMin.trim() !== d.priceMin ||
    state.priceMax.trim() !== d.priceMax ||
    state.tag !== d.tag
  );
}
