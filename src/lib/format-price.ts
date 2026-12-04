export function formatBDTPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-IN")}`;
}
