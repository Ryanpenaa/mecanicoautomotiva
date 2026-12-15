import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const tracking = readFileSync(new URL("./tracking.ts", import.meta.url), "utf8");
const pixel = readFileSync(new URL("./meta-pixel.ts", import.meta.url), "utf8");
const route = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");

test("the original tracking_id is persisted to TrackUp", () => {
  assert.match(tracking, /TRACKUP_VISITOR_ENDPOINT/);
  assert.match(tracking, /visit_code:\s*session\.tracking_id/);
  assert.match(tracking, /persistTrackupVisit\(session\)/);
});

test("JavaScript checkout redirects carry click_id and provider tracking aliases", () => {
  assert.match(tracking, /checkoutUrl\.searchParams\.set\("click_id",\s*session\.tracking_id\)/);
  assert.match(tracking, /\["src",\s*"sck",\s*"xcod"\]/);
  assert.match(tracking, /persistTrackupVisit\(session,\s*"checkout_click"\)/);
});

test("every checkout goes to Vega with no split, and the app manages its own InitiateCheckout event", () => {
  assert.doesNotMatch(tracking, /wiven|checkout-experiment|resolveCheckoutDestination/i);
  assert.doesNotMatch(pixel, /wiven|checkout-experiment|checkout_variant/i);
  assert.match(tracking, /new URL\(baseUrl\)/);
  assert.match(route, /trackupManaged/);
  assert.match(route, /trackInitiateCheckout\("profissional"/);
  assert.match(pixel, /sendMetaEvent\("track",\s*"InitiateCheckout"/);
});
