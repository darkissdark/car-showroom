export function parsePriceInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0) {
    return null;
  }
  return value;
}

export function isPriceRangeInvalid(priceMin: string, priceMax: string): boolean {
  const min = parsePriceInput(priceMin);
  const max = parsePriceInput(priceMax);
  return min !== null && max !== null && min > max;
}
