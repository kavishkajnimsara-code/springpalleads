export const META_PIXEL_ID = "2352557198872081";

declare global {
  interface Window {
    fbq?: (
      command: "init" | "track" | "trackCustom",
      eventNameOrPixelId: string,
      params?: Record<string, unknown>,
      options?: { eventID?: string }
    ) => void;
  }
}

/**
 * Safely triggers a standard Meta Pixel event (e.g., "Lead", "CompleteRegistration").
 * Supports optional `eventId` for automatic deduplication with Meta Conversions API.
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  try {
    if (eventId) {
      window.fbq("track", eventName, params ?? {}, { eventID: eventId });
    } else if (params) {
      window.fbq("track", eventName, params);
    } else {
      window.fbq("track", eventName);
    }
  } catch {
    // Never break the customer funnel if tracking fails
  }
}
