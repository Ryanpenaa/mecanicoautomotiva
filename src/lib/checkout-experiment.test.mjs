import { test } from "node:test";
import assert from "node:assert/strict";
import { buildVegaCheckoutUrl } from "./tracking.ts";

// The three Vega Checkout links configured in src/config/oferta.ts.
const VEGA_CHECKOUT_URLS = [
  "https://checkout.kitpro.store/VCCL1O8SD8R0",
  "https://checkout.kitpro.store/VCCL1O8SD8QX",
  "https://checkout.kitpro.store/VCCL1O8SD8QW",
];

test("all three offers go to Vega Checkout and preserve attribution, even for visitors previously assigned to Wiven", () => {
  const values = new Map([["mm_checkout_ab_v1", "wiven"]]);
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  const previousFetch = globalThis.fetch;
  globalThis.window = {
    localStorage: storage, sessionStorage: storage,
    location: { search: "?fbclid=testclick123&utm_source=facebook&utm_campaign=vega_only", href: "https://example.com/?fbclid=testclick123&utm_source=facebook&utm_campaign=vega_only" },
    navigator: { userAgent: "test" },
  };
  globalThis.document = { cookie: "", referrer: "" };
  globalThis.fetch = async () => new Response(null, { status: 204 });
  try {
    for (const baseUrl of VEGA_CHECKOUT_URLS) {
      const url = new URL(buildVegaCheckoutUrl(baseUrl));
      assert.equal(url.hostname, "checkout.kitpro.store");
      assert.equal(url.pathname, new URL(baseUrl).pathname);
      assert.equal(url.searchParams.has("checkout_variant"), false);
      assert.equal(url.searchParams.has("checkout_experiment"), false);
      assert.equal(url.searchParams.get("fbclid"), "testclick123");
      assert.equal(url.searchParams.get("utm_source"), "facebook");
      assert.equal(url.searchParams.get("utm_campaign"), "vega_only");
      assert.match(url.searchParams.get("click_id") ?? "", /^trk_/);
    }
  } finally {
    globalThis.window = previousWindow;
    globalThis.document = previousDocument;
    globalThis.fetch = previousFetch;
  }
});
