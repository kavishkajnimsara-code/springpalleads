import crypto from "crypto";
import { META_PIXEL_ID } from "@/lib/meta-pixel";
import { PRODUCT_LABELS, type CallStatus, type ProductType } from "@/types/lead";

const META_GRAPH_API_VERSION = "v21.0";
const META_CAPI_TIMEOUT_MS = 3500;

/**
 * Normalizes and SHA-256 hashes a string according to Meta Conversions API rules.
 */
export function hashMetaValue(raw: string): string {
  return crypto
    .createHash("sha256")
    .update(raw.trim().toLowerCase(), "utf8")
    .digest("hex");
}

/**
 * Normalizes a phone number to digits-only with country code (e.g. "+94716494884" -> "94716494884")
 * and SHA-256 hashes it for Meta Conversions API `user_data.ph`.
 */
export function hashMetaPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  return crypto.createHash("sha256").update(digits, "utf8").digest("hex");
}

/**
 * Splits a full customer name into lowercase first and last name tokens for Meta hashing.
 */
export function splitNameParts(fullName: string): {
  firstName: string | null;
  lastName: string | null;
} {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: null, lastName: null };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: null };
  }
  return {
    firstName: parts[0],
    lastName: parts[parts.length - 1],
  };
}

/**
 * Extracts a specific cookie value from a raw `Cookie` header string.
 */
export function parseCookieValue(
  cookieHeader: string | null,
  cookieName: string
): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const name = pair.slice(0, idx).trim();
    if (name === cookieName) {
      const value = pair.slice(idx + 1).trim();
      return value ? decodeURIComponent(value) : null;
    }
  }
  return null;
}

function getCapiConfig(): {
  accessToken: string;
  pixelId: string;
  testEventCode?: string;
} | null {
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    return null;
  }

  const pixelId = process.env.META_PIXEL_ID?.trim() || META_PIXEL_ID;
  const testEventCode = process.env.META_TEST_EVENT_CODE?.trim() || undefined;
  return { accessToken, pixelId, testEventCode };
}

async function postToMetaCapi(eventPayload: Record<string, unknown>): Promise<void> {
  const config = getCapiConfig();
  if (!config) {
    return;
  }

  const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${config.pixelId}/events?access_token=${encodeURIComponent(config.accessToken)}`;

  const body: Record<string, unknown> = {
    data: [eventPayload],
  };
  if (config.testEventCode) {
    body.test_event_code = config.testEventCode;
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(META_CAPI_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[Meta CAPI] HTTP ${response.status}:`,
        errorText.slice(0, 300)
      );
    }
  } catch (error) {
    console.error("[Meta CAPI] Request failed:", error);
  }
}

/**
 * Sends a server-side Website Lead event to Meta Conversions API with `event_id`
 * for automatic deduplication against the browser Meta Pixel.
 */
export async function sendMetaWebsiteLeadEvent(input: {
  eventId: string;
  leadId: string;
  customerName: string;
  phoneNumber: string;
  productType: ProductType;
  eventSourceUrl?: string | null;
  clientIp?: string | null;
  userAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
}): Promise<void> {
  const { firstName, lastName } = splitNameParts(input.customerName);

  const userData: Record<string, unknown> = {
    ph: [hashMetaPhone(input.phoneNumber)],
    country: [hashMetaValue("lk")],
    external_id: [hashMetaValue(input.leadId)],
  };

  if (firstName) userData.fn = [hashMetaValue(firstName)];
  if (lastName) userData.ln = [hashMetaValue(lastName)];
  if (input.clientIp && input.clientIp !== "unknown") {
    userData.client_ip_address = input.clientIp;
  }
  if (input.userAgent) userData.client_user_agent = input.userAgent;
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  await postToMetaCapi({
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: "website",
    ...(input.eventSourceUrl ? { event_source_url: input.eventSourceUrl } : {}),
    user_data: userData,
    custom_data: {
      content_name: PRODUCT_LABELS[input.productType],
      content_category: input.productType,
    },
  });
}

/**
 * Sends a CRM Conversion event (`action_source: "system_generated"`) to Meta CAPI
 * when a Spring Pal admin marks a lead as `converted` in the dashboard.
 */
export async function sendMetaCrmConversionEvent(input: {
  leadId: string;
  customerName: string;
  phoneNumber: string;
  productType: ProductType;
  callStatus: CallStatus;
}): Promise<void> {
  const { firstName, lastName } = splitNameParts(input.customerName);

  const userData: Record<string, unknown> = {
    ph: [hashMetaPhone(input.phoneNumber)],
    country: [hashMetaValue("lk")],
    external_id: [hashMetaValue(input.leadId)],
  };

  if (firstName) userData.fn = [hashMetaValue(firstName)];
  if (lastName) userData.ln = [hashMetaValue(lastName)];

  await postToMetaCapi({
    event_name: "Converted",
    event_time: Math.floor(Date.now() / 1000),
    event_id: `crm-converted-${input.leadId}`,
    action_source: "system_generated",
    user_data: userData,
    custom_data: {
      event_source: "crm",
      lead_event_source: "Spring Pal Admin",
      content_name: PRODUCT_LABELS[input.productType],
      content_category: input.productType,
      call_status: input.callStatus,
    },
  });
}
