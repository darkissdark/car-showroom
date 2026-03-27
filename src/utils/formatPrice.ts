const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return usd.format(value);
}

export function effectivePrice(price: number, discountPercentage: number): number {
  return price * (1 - discountPercentage / 100);
}
