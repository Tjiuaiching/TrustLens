// HTTP/asset smoke checks only. This does not substitute for a real browser.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.argv[2] ?? "http://127.0.0.1:4173";
const paths = [
  "/",
  "/scam",
  "/privacy",
  "/methodology",
  "/about",
  "/unknown-route",
];
let index = "";
for (const path of paths) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.ok(html.includes('id="root"'), path);
  assert.ok(html.includes("TrustLens"), path);
  if (path === "/") index = html;
}
const assets = [...index.matchAll(/(?:src|href)="([^"#]+)"/gu)]
  .map((match) => match[1])
  .filter((path) => path.startsWith("/"));
assert.ok(assets.some((path) => path.endsWith(".js")));
assert.ok(assets.some((path) => path.endsWith(".css")));
for (const asset of assets) {
  const response = await fetch(base + asset);
  assert.equal(response.status, 200, asset);
  const body = await response.text();
  assert.ok(body.length > 0, asset);
  if (asset.endsWith(".css"))
    assert.ok(
      !/https?:\/\//u.test(body.replaceAll("http://www.w3.org/2000/svg", "")),
      "Remote CSS resource",
    );
}
const mascots = JSON.parse(readFileSync("public/mascot/manifest.json", "utf8"));
for (const mascot of mascots) {
  for (const [suffix, expectedType, expectedBytes] of [
    [".png", "image/png", mascot.pngBytes],
    [".webp", "image/webp", mascot.webpBytes],
    ["-640.webp", "image/webp", mascot.responsiveBytes],
  ]) {
    const response = await fetch(`${base}/mascot/${mascot.name}${suffix}`);
    assert.equal(response.status, 200, mascot.name + suffix);
    assert.ok(
      response.headers.get("content-type")?.includes(expectedType),
      mascot.name + suffix,
    );
    assert.equal(
      (await response.arrayBuffer()).byteLength,
      expectedBytes,
      mascot.name + suffix,
    );
  }
}
console.log(
  `HTTP smoke check passed: ${paths.length} document paths, ${assets.length} app assets, ${mascots.length * 3} mascot assets. Not a browser or deployed Vercel check.`,
);
