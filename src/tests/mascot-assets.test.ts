import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { MASCOT_DIMENSIONS } from "../utils/mascot";

interface AssetRecord {
  name: keyof typeof MASCOT_DIMENSIONS;
  width: number;
  height: number;
  pngBytes: number;
  webpBytes: number;
  pngSha256: string;
  pixelIdentical: boolean;
  responsiveBytes: number;
  responsiveWidth: number;
  responsiveHeight: number;
  alphaRange: [number, number];
}
const assetDir = resolve("public/mascot");
const manifest = JSON.parse(
  readFileSync(resolve(assetDir, "manifest.json"), "utf8"),
) as AssetRecord[];
describe("supplied mascot files and optimized local paths", () => {
  it("records every required expression without replacing its original PNG", () => {
    expect(manifest.map((a) => a.name).sort()).toEqual(
      Object.keys(MASCOT_DIMENSIONS).sort(),
    );
  });
  it.each(manifest)("preserves and serves the $name assets", (asset) => {
    const png = readFileSync(resolve(assetDir, `${asset.name}.png`));
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(
      MASCOT_DIMENSIONS[asset.name],
    );
    expect(png[25]).toBe(6); // PNG RGBA color type.
    expect(createHash("sha256").update(png).digest("hex")).toBe(
      asset.pngSha256,
    );
    expect(png.length).toBe(asset.pngBytes);
    for (const [suffix, bytes] of [
      ["", asset.webpBytes],
      ["-640", asset.responsiveBytes],
    ] as const) {
      const webp = readFileSync(
        resolve(assetDir, `${asset.name}${suffix}.webp`),
      );
      expect(webp.subarray(0, 4).toString()).toBe("RIFF");
      expect(webp.subarray(8, 12).toString()).toBe("WEBP");
      expect(webp.length).toBe(bytes);
      expect(webp.length).toBeLessThan(png.length);
    }
    expect(asset.responsiveWidth).toBe(640);
    expect(
      Math.abs(
        asset.responsiveWidth / asset.responsiveHeight -
          asset.width / asset.height,
      ),
    ).toBeLessThan(0.003);
    expect(asset.alphaRange[0]).toBe(0);
    expect(asset.pixelIdentical).toBe(true); // Verified by the conversion script's decoded-pixel comparison.
  });
});
