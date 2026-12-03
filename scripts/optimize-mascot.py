"""Create local lossless WebP derivatives; preserve and verify the original RGBA pixels."""
import json
import hashlib
from pathlib import Path
from PIL import Image, ImageChops

asset_dir = Path(__file__).resolve().parents[1] / "public" / "mascot"
names = ["sleepy", "confused", "confident", "alert", "investigating", "suspicious"]
report = []
for name in names:
    original = asset_dir / f"{name}.png"
    target = asset_dir / f"{name}.webp"
    with Image.open(original) as image:
        assert image.format == "PNG" and image.mode == "RGBA", original
        image.save(target, "WEBP", lossless=True, exact=True, method=6)
        with Image.open(target) as optimized:
            assert optimized.size == image.size
            assert optimized.mode == "RGBA"
            assert ImageChops.difference(image, optimized).getbbox(alpha_only=False) is None
        small = image.copy()
        small.thumbnail((640, 640), Image.Resampling.LANCZOS)
        small_target = asset_dir / f"{name}-640.webp"
        small.save(small_target, "WEBP", lossless=True, exact=True, method=6)
        with Image.open(small_target) as decoded:
            assert decoded.size == small.size
            assert ImageChops.difference(small, decoded).getbbox(alpha_only=False) is None
        report.append({"name":name, "width":image.width, "height":image.height,
                       "pngBytes":original.stat().st_size, "webpBytes":target.stat().st_size,
                       "pixelIdentical":True, "alphaRange":image.getextrema()[3],
                       "pngSha256":hashlib.sha256(original.read_bytes()).hexdigest(),
                       "responsiveWidth":small.width, "responsiveHeight":small.height,
                       "responsiveBytes":small_target.stat().st_size})
(asset_dir / "manifest.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
print(json.dumps(report, indent=2))
