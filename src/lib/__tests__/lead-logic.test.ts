import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createLeadUpdateToken,
  verifyLeadUpdateToken,
} from "../lead-token";
import { checkRateLimit } from "../rate-limit";
import { buildLeadsCsv, escapeCsvCell } from "../admin-csv";
import { generateCouponCode } from "../coupon";
import {
  hashMetaPhone,
  hashMetaValue,
  parseCookieValue,
  splitNameParts,
} from "../meta-capi";
import {
  normalizeSriLankanPhone,
  sanitizeUtmParams,
  validateCustomerName,
  validateMattressDimensions,
  validateProductType,
} from "../validation";

describe("Sri Lankan phone validation & normalization", () => {
  it("normalizes local 07XXXXXXXX numbers to +947XXXXXXXX", () => {
    const res = normalizeSriLankanPhone("077 123 4567");
    assert.equal(res.valid, true);
    assert.equal(res.normalized, "+94771234567");
  });

  it("normalizes +947XXXXXXXX numbers consistently", () => {
    const res = normalizeSriLankanPhone("+94 71-987-6543");
    assert.equal(res.valid, true);
    assert.equal(res.normalized, "+94719876543");
  });

  it("supports 947XXXXXXXX and 00947XXXXXXXX formats", () => {
    assert.equal(normalizeSriLankanPhone("94761112222").normalized, "+94761112222");
    assert.equal(normalizeSriLankanPhone("0094701112222").normalized, "+94701112222");
  });

  it("rejects invalid prefixes, landlines, and malformed inputs", () => {
    assert.equal(normalizeSriLankanPhone("0112345678").valid, false);
    assert.equal(normalizeSriLankanPhone("0731234567").valid, false);
    assert.equal(normalizeSriLankanPhone("07712345").valid, false);
    assert.equal(normalizeSriLankanPhone("abc").valid, false);
    assert.equal(normalizeSriLankanPhone("").valid, false);
  });
});

describe("Customer name, product, UTM, and dimension validation", () => {
  it("validates and sanitizes customer name", () => {
    const res = validateCustomerName("  Kasun   Perera  ");
    assert.equal(res.valid, true);
    assert.equal(res.value, "Kasun Perera");
    assert.equal(validateCustomerName("A").valid, false);
  });

  it("validates product type strictly", () => {
    assert.equal(validateProductType("mattress_only").valid, true);
    assert.equal(validateProductType("divan_bed_mattress").valid, true);
    assert.equal(validateProductType("sofa").valid, false);
  });

  it("sanitizes UTM tracking parameters", () => {
    const utm = sanitizeUtmParams({
      utm_source: "facebook",
      utm_medium: "paid",
      utm_campaign: "november_sale",
      utm_content: "  video_ad_1  ",
    });
    assert.equal(utm.source, "facebook");
    assert.equal(utm.utm_source, "facebook");
    assert.equal(utm.utm_medium, "paid");
    assert.equal(utm.utm_campaign, "november_sale");
    assert.equal(utm.utm_content, "video_ad_1");
    assert.equal(utm.utm_term, null);
  });

  it("validates preset and custom mattress dimensions", () => {
    const preset = validateMattressDimensions({
      isCustom: false,
      sizeId: "75x60",
      mattressLength: 75,
      mattressWidth: 60,
    });
    assert.equal(preset.valid, true);
    assert.equal(preset.sizeLabel, "75 × 60 inches");

    const custom = validateMattressDimensions({
      isCustom: true,
      mattressLength: 78,
      mattressWidth: 64,
    });
    assert.equal(custom.valid, true);
    assert.equal(custom.sizeLabel, "Custom: 78 × 64 inches");

    const invalid = validateMattressDimensions({
      isCustom: true,
      mattressLength: 10,
      mattressWidth: 200,
    });
    assert.equal(invalid.valid, false);
  });
});

describe("Short-lived lead update token security", () => {
  const leadId = "11111111-2222-4333-8444-555555555555";

  it("signs and verifies a valid token for the matching lead", () => {
    const { token } = createLeadUpdateToken(leadId, 60_000);
    const verification = verifyLeadUpdateToken(token, leadId);
    assert.equal(verification.valid, true);
  });

  it("rejects token used against a different lead ID", () => {
    const { token } = createLeadUpdateToken(leadId, 60_000);
    const verification = verifyLeadUpdateToken(
      token,
      "99999999-2222-4333-8444-555555555555"
    );
    assert.equal(verification.valid, false);
    if (!verification.valid) {
      assert.equal(verification.reason, "LEAD_MISMATCH");
    }
  });

  it("rejects tampered tokens", () => {
    const { token } = createLeadUpdateToken(leadId, 60_000);
    const tampered = `${token}x`;
    const verification = verifyLeadUpdateToken(tampered, leadId);
    assert.equal(verification.valid, false);
    if (!verification.valid) {
      assert.equal(verification.reason, "INVALID_SIGNATURE");
    }
  });

  it("rejects expired tokens with EXPIRED reason", () => {
    const { token } = createLeadUpdateToken(leadId, -1000);
    const verification = verifyLeadUpdateToken(token, leadId);
    assert.equal(verification.valid, false);
    if (!verification.valid) {
      assert.equal(verification.reason, "EXPIRED");
    }
  });
});

describe("Rate limiter", () => {
  it("blocks requests exceeding the configured window limit", () => {
    const key = `test-rate-limit-${Date.now()}`;
    const opts = { maxRequests: 2, windowMs: 60_000 };

    assert.equal(checkRateLimit(key, opts).allowed, true);
    assert.equal(checkRateLimit(key, opts).allowed, true);

    const third = checkRateLimit(key, opts);
    assert.equal(third.allowed, false);
    assert.ok(third.retryAfterSeconds >= 1);
  });
});

describe("Admin CSV export escaping", () => {
  it("escapes quotes, commas, and neutralizes spreadsheet formulas", () => {
    assert.equal(escapeCsvCell('Kasun, "Jr"'), '"Kasun, ""Jr"""');
    assert.equal(escapeCsvCell("=SUM(A1:A2)"), "'=SUM(A1:A2)");
    assert.equal(escapeCsvCell("+94771234567"), "'+94771234567");
  });

  it("builds a UTF-8 BOM CSV with headers and lead data", () => {
    const csv = buildLeadsCsv([
      {
        id: "11111111-2222-4333-8444-555555555555",
        customer_name: "Kasun Perera",
        phone_number: "+94771234567",
        product_type: "mattress_only",
        coupon_code: "SP50-7K4M92",
        mattress_length: 75,
        mattress_width: 60,
        size_label: "75 × 60 inches",
        lead_status: "completed",
        call_status: "new",
        assigned_agent: "Nipuna",
        admin_notes: "Call after 5pm",
        source: "facebook",
        utm_source: "facebook",
        utm_medium: "paid",
        utm_campaign: "nov_sale",
        utm_content: null,
        utm_term: null,
        created_at: "2026-11-26T10:00:00.000Z",
        completed_at: "2026-11-26T10:02:00.000Z",
        updated_at: "2026-11-26T10:02:00.000Z",
      },
    ]);
    assert.ok(csv.startsWith("\uFEFFLead ID,Created At,Coupon Code,Customer Name"));
    assert.ok(csv.includes("SP50-7K4M92,Kasun Perera,'+94771234567,Mattress Only"));
    assert.ok(csv.includes("Call after 5pm"));
  });
});

describe("Custom discount coupon code generator", () => {
  it("formats coupon as SP50- followed by the last 7 digits of the contact number", () => {
    assert.equal(generateCouponCode("+94716494884"), "SP50-6494884");
    assert.equal(generateCouponCode("077 123 4567"), "SP50-1234567");
  });
});

describe("Meta Conversions API helpers", () => {
  it("hashes normalized phone numbers consistently with SHA-256", () => {
    assert.equal(
      hashMetaPhone("+94 71 649 4884"),
      hashMetaPhone("94716494884")
    );
    assert.equal(hashMetaPhone("+94716494884").length, 64);
    assert.equal(hashMetaValue("  LK "), hashMetaValue("lk"));
  });

  it("splits customer names and parses Meta cookies cleanly", () => {
    assert.deepEqual(splitNameParts("Kasun Janindu Perera"), {
      firstName: "Kasun",
      lastName: "Perera",
    });
    assert.deepEqual(splitNameParts("Kasun"), {
      firstName: "Kasun",
      lastName: null,
    });
    assert.equal(
      parseCookieValue("_fbp=fb.1.12345.67890; _fbc=fb.1.99999.abc", "_fbc"),
      "fb.1.99999.abc"
    );
  });
});
