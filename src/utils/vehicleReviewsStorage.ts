const STORAGE_KEY = "car-showroom:user-reviews";

export type StoredReview = {
  id: string;
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
};

export function readAllStored(): Record<string, StoredReview[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, StoredReview[]>;
  } catch {
    return {};
  }
}

export function readStoredForVehicle(vehicleId: number): StoredReview[] {
  const list = readAllStored()[String(vehicleId)];
  return Array.isArray(list) ? list : [];
}

export function appendStoredReview(vehicleId: number, review: StoredReview): void {
  const all = readAllStored();
  const key = String(vehicleId);
  const existing = all[key];
  const list = Array.isArray(existing) ? existing : [];
  all[key] = [...list, review];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
