import { CHECKOUT, WIVEN_CHECKOUT } from "@/config/oferta";

export type CheckoutVariant = "kitpro" | "wiven";
export const CHECKOUT_EXPERIMENT = "checkout_ab_v1";
export const CHECKOUT_VARIANT_KEY = "mm_checkout_ab_v1";
let memoryVariant: CheckoutVariant | null = null;

export function chooseCheckoutVariant(random: number): CheckoutVariant {
  return random < 0.5 ? "kitpro" : "wiven";
}

export function getCheckoutVariant(): CheckoutVariant {
  if (typeof window === "undefined") return "kitpro";
  for (const storageName of ["localStorage", "sessionStorage"] as const) {
    try {
      const stored = window[storageName].getItem(CHECKOUT_VARIANT_KEY);
      if (stored === "kitpro" || stored === "wiven") {
        memoryVariant = stored;
        return stored;
      }
    } catch {
      // Restricted storage must never prevent a purchase.
    }
  }
  memoryVariant ??= chooseCheckoutVariant(Math.random());
  for (const storageName of ["localStorage", "sessionStorage"] as const) {
    try {
      window[storageName].setItem(CHECKOUT_VARIANT_KEY, memoryVariant);
    } catch {
      // Keep the assignment in memory when browser storage is unavailable.
    }
  }
  return memoryVariant;
}

export function getCheckoutUrls(variant: CheckoutVariant) {
  return variant === "wiven" ? WIVEN_CHECKOUT : CHECKOUT;
}

export function resolveCheckoutDestination(baseUrl: string, variant: CheckoutVariant): string {
  const key = (Object.keys(CHECKOUT) as Array<keyof typeof CHECKOUT>).find(
    (key) => CHECKOUT[key] === baseUrl || WIVEN_CHECKOUT[key] === baseUrl,
  );
  return key ? getCheckoutUrls(variant)[key] : baseUrl;
}