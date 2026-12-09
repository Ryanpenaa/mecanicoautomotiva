import { test } from "node:test";
import assert from "node:assert/strict";
import { CHECKOUT, WIVEN_CHECKOUT } from "../config/oferta.ts";
import { chooseCheckoutVariant, getCheckoutVariant, resolveCheckoutDestination, CHECKOUT_VARIANT_KEY } from "./checkout-experiment.ts";
import { buildVegaCheckoutUrl } from "./tracking.ts";

test("half of the random range goes to each checkout", () => {
  const assignments = Array.from({ length: 1000 }, (_, i) => chooseCheckoutVariant(i / 1000));
  assert.equal(assignments.filter((v) => v === "kitpro").length, 500);
  assert.equal(assignments.filter((v) => v === "wiven").length, 500);
});

for (const [key, offer, original] of [
  ["BASIC_CHECKOUT_URL", "HWVUZK3", "https://checkout.kitpro.store/VCCL1O8SD8R0"],
  ["UPSELL_PRO_CHECKOUT_URL", "X6FL8GW", "https://checkout.kitpro.store/VCCL1O8SD8QX"],
  ["PRO_CHECKOUT_URL", "1HF7HJG", "https://checkout.kitpro.store/VCCL1O8SD8QW"],
]) {
  test(`${key} uses the correct Wiven offer and keeps the original arm`, () => {
    assert.equal(resolveCheckoutDestination(CHECKOUT[key], "wiven"), `https://checkout.wiven.com.br/checkout/cmxfaon5n00fs01pnwl0hiq7g?offer=${offer}`);
    assert.equal(resolveCheckoutDestination(WIVEN_CHECKOUT[key], "kitpro"), original);
  });
}

test("visitor assignment is reused and all three prices preserve attribution", () => {
  const values = new Map([[CHECKOUT_VARIANT_KEY, "wiven"]]);
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  const previousFetch = globalThis.fetch;
  globalThis.window = {
    localStorage: storage, sessionStorage: storage,
    location: { search: "?fbclid=testclick123&utm_source=facebook&utm_campaign=checkout_test", href: "https://example.com/?fbclid=testclick123&utm_source=facebook&utm_campaign=checkout_test" },
    navigator: { userAgent: "test" },
  };
  globalThis.document = { cookie: "", referrer: "" };
  globalThis.fetch = async () => new Response(null, { status: 204 });
  try {
    assert.equal(getCheckoutVariant(), "wiven");
    for (const [key, offer] of [["BASIC_CHECKOUT_URL", "HWVUZK3"], ["UPSELL_PRO_CHECKOUT_URL", "X6FL8GW"], ["PRO_CHECKOUT_URL", "1HF7HJG"]]) {
      const url = new URL(buildVegaCheckoutUrl(CHECKOUT[key]));
      assert.equal(url.hostname, "checkout.wiven.com.br");
      assert.equal(url.searchParams.get("offer"), offer);
      assert.equal(url.searchParams.get("checkout_variant"), "wiven");
      assert.equal(url.searchParams.get("fbclid"), "testclick123");
      assert.equal(url.searchParams.get("utm_source"), "facebook");
      assert.equal(url.searchParams.get("utm_campaign"), "checkout_test");
      assert.match(url.searchParams.get("click_id") ?? "", /^trk_/);
    }
    assert.equal(getCheckoutVariant(), "wiven");
  } finally {
    globalThis.window = previousWindow;
    globalThis.document = previousDocument;
    globalThis.fetch = previousFetch;
  }
});