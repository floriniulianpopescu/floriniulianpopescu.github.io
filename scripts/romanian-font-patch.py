"""Build tiny patch fonts that add Romanian ț and Ț to the site's fonts.

Gloria Hallelujah and Indie Flower have no glyphs for U+021B (ț) or U+021A
(Ț), so browsers borrow them from another font. Both fonts do contain the
correct comma-below shapes, filed under the old cedilla code points U+0163
and U+0162. This script copies those two glyphs into a small font that maps
them to ț and Ț. src/styles/global.css loads it for just those characters.

Run after changing the Fontsource packages (needs fonttools and brotli):
    pip install fonttools brotli
    python3 scripts/romanian-font-patch.py
"""

from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FAMILIES = {"gloria-hallelujah": "Gloria Hallelujah", "indie-flower": "Indie Flower"}
# Romanian code point -> code point whose glyph already has the right shape
REMAP = {0x021A: 0x0162, 0x021B: 0x0163}

for slug, family in FAMILIES.items():
    source = ROOT / f"node_modules/@fontsource/{slug}/files/{slug}-latin-ext-400-normal.woff"
    font = TTFont(source)

    options = subset.Options()
    options.layout_features = []
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=list(REMAP.values()))
    subsetter.subset(font)

    for table in font["cmap"].tables:
        if not table.isUnicode():
            continue
        glyphs = {target: table.cmap[old] for target, old in REMAP.items() if old in table.cmap}
        table.cmap = glyphs

    # A modified font must not carry the original's name (SIL OFL).
    patch_name = f"{family} Romanian Patch"
    for record in font["name"].names:
        if record.nameID in (1, 4, 16):
            record.string = patch_name
        elif record.nameID == 6:
            record.string = patch_name.replace(" ", "")

    font.flavor = "woff2"
    out = ROOT / f"src/fonts/{slug}-romanian-patch.woff2"
    font.save(out)
    print(f"{out.relative_to(ROOT)}: {out.stat().st_size} bytes")
