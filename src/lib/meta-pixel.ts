/** Meta Pixel — env로 덮어쓰기 가능, 기본값: 뽕순이네(jenju.agapet.co.kr) */
const DEFAULT_META_PIXEL_ID = "1195621766530937";

export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || DEFAULT_META_PIXEL_ID;

export const META_CHECKOUT_UNIT_VALUE = 35_000;

export function isMetaPixelConfigured(): boolean {
  return /^\d{8,20}$/.test(META_PIXEL_ID);
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackMetaEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) return;
  if (params) window.fbq("track", event, params);
  else window.fbq("track", event);
}