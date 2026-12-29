"""Offline maintenance only. Extend the bundled TrueType fonts using FontTools.

Run after replacing either source face. Preserve every existing glyph ID and
mapping, including the CJK outlines, and assign distinct IDs for text extraction.
"""
from pathlib import Path
from unicodedata import normalize
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

FONTS = Path(__file__).resolve().parents[1] / "homework-server" / "fonts"
LOWER = "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ"
UPPER = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁱⁿ"


def extend(path, family):
    font = TTFont(path, recalcTimestamp=False)
    assert font["head"].unitsPerEm == 1000
    cmap = font.getBestCmap()
    order = font.getGlyphOrder().copy()
    glyf = font["glyf"]
    for char in LOWER + UPPER:
        cp = ord(char)
        if cp in cmap:
            continue
        base = normalize("NFKC", char)
        # The compact face omits Greek letters. The full face covers them.
        if base == "−" and ord(base) not in cmap:
            base = "-"
        source = cmap.get(ord(base))
        if not source:
            if path.name == "PaperText.ttf" and base in "βγρφχ":
                continue
            raise ValueError(f"Missing source for {char}")
        original = glyf[source]
        advance = font["hmtx"][source][0]
        # Match the height and advance of the built-in superscript digits.
        sx, sy = 0.70, 0.60
        width = 411 if base.isdigit() else round(advance * sx)
        dx = round((width - advance * sx) / 2)
        dy = -145 if char in LOWER else 441
        if base == "-":
            sx, dx, dy = 1, 0, dy + 54
            width = 389
        name = f"uni{cp:04X}"
        pen = TTGlyphPen(glyf)
        pen.addComponent(source, (sx, 0, 0, sy, dx, dy))
        glyf[name] = pen.glyph()
        order.append(name)
        font["hmtx"][name] = (width, round(dx + original.xMin * sx))
        font["vmtx"][name] = (1000, round(880 - dy - original.yMax * sy))
        for table in font["cmap"].tables:
            if table.isUnicode() and table.format in (4, 12):
                table.cmap[cp] = name

    if len(order) == font["maxp"].numGlyphs:
        return
    font.setGlyphOrder(order)
    font["maxp"].numGlyphs = len(order)
    names = font["name"]
    for name_id, text in {1: family, 2: "Regular", 3: family + " Regular 1.0",
                          4: family + " Regular", 6: family.replace(" ", "") + "-Regular"}.items():
        names.setName(text, name_id, 3, 1, 1033)
    font.save(path)


if __name__ == "__main__":
    extend(FONTS / "PaperText.ttf", "AP Paper Compact")
    extend(FONTS / "NotoSansSC-Regular.ttf", "AP Paper SC")
