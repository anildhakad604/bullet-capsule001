/**
 * Single source of truth for pricing. Every price on the page (hero price
 * row, boxed offer, sticky bar) is derived from these two numbers.
 */
export const MRP = 3500;
export const PRICE = 999;
export const SAVINGS = MRP - PRICE;

/** Formats a rupee amount with Indian digit grouping, e.g. 3500 -> "₹3,500". */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** id of the order form; every "Order Now" button scrolls to it. */
export const LEAD_FORM_ID = "nutrafirstLeadForm";
