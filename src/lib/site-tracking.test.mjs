import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = readFileSync(new URL("../routes/__root.tsx", import.meta.url), "utf8");
const trackerUrl =
  "https://painelpessoallow.lovable.app/trackup-site.js?product=de2cc60f-8ac4-44a3-bca8-b629f613aa12";

test("the supplied site tracker is loaded once and asynchronously", () => {
  const occurrences = root.split(trackerUrl).length - 1;
  assert.equal(occurrences, 1);
  assert.match(
    root,
    /src: "https:\/\/painelpessoallow\.lovable\.app\/trackup-site\.js\?product=de2cc60f-8ac4-44a3-bca8-b629f613aa12",\s*async: true,/,
  );
});

test("the previous Meta Pixel bootstrap and beacon are absent", () => {
  assert.doesNotMatch(root, /1414444593913961/);
  assert.doesNotMatch(root, /connect\.facebook\.net\/en_US\/fbevents\.js/);
  assert.doesNotMatch(root, /facebook\.com\/tr\?/);
  assert.doesNotMatch(root, /fbq\('init'/);
});
