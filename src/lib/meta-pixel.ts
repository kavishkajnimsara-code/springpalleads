export const META_PIXEL_ID = "2352557198872081";

declare global {
  interface Window {
    fbq?: (
      command: "init" | "track" | "trackCustom",
      eventNameOrPixelId: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

/**
 * Safely triggers a standard Meta Pixel event (e.g., "Lead", "CompleteRegistration").
 * Fails silently if the pixel script is blocked or not yet loaded.
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  try {
    if (params) {
      window.fbq("track", eventName, params);
    } else {
      window.fbq("track", eventName);
    }
  } catch {
    // Never break the customer funnel if tracking fails
  }
}
